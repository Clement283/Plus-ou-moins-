/**
 * Jetons (tokens) consommés par une session Claude Code, par étape et par poste.
 * Lit le journal de la session (~/.claude/projects/<dossier>/<session>.jsonl) et ceux de ses sous-agents.
 *
 *   npx tsx scripts/jetons.ts --etapes "Écriture@2026-12-03T10:00:00Z,Audit@2026-12-03T10:40:00Z" [--fin <date>] [--session <fichier.jsonl>]
 *
 * --etapes : nom@début de chaque étape (date de `date -u +%FT%TZ`), dans l'ordre ; une étape va jusqu'au début de la suivante,
 *            la dernière jusqu'à --fin (défaut : maintenant). Sans --etapes : toute la session.
 * --session : journal à lire (défaut : le plus récent du dossier du projet courant).
 * Postes : lecture (Read, Grep, Glob), écriture (Write, Edit), commandes (Bash : tests, parcours), sous-agents (un par agent,
 * avec sa description), autres (réponses sans outil, Skill…). Chaque tour de l'assistant est compté au poste de l'outil qu'il appelle.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, join } from 'node:path';

type Usage = { input_tokens?: number; output_tokens?: number; cache_creation_input_tokens?: number; cache_read_input_tokens?: number };
type Line = { type?: string; timestamp?: string; message?: { id?: string; usage?: Usage; content?: { type: string; name?: string }[] } };
type Count = { lus: number; cache: number; ecrits: number; tours: number };

const arg = (name: string): string | undefined => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : undefined;
};

function sessionFile(): string {
  const given = arg('session');
  if (given) return given;
  const dir = join(homedir(), '.claude', 'projects', process.cwd().replace(/[^A-Za-z0-9]/g, '-'));
  const files = readdirSync(dir).filter((f) => f.endsWith('.jsonl')).map((f) => join(dir, f));
  if (!files.length) throw new Error(`Aucun journal de session dans ${dir}`);
  return files.sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0]!;
}

/** Un tour de l'assistant par message (le même message peut être écrit en plusieurs lignes : compté une fois). */
function turns(file: string): { at: number; usage: Usage; tools: string[] }[] {
  const seen = new Map<string, { at: number; usage: Usage; tools: string[] }>();
  for (const raw of readFileSync(file, 'utf8').split('\n')) {
    if (!raw.trim()) continue;
    let l: Line;
    try {
      l = JSON.parse(raw) as Line;
    } catch {
      continue;
    }
    const m = l.message;
    if (l.type !== 'assistant' || !m?.usage || !l.timestamp) continue;
    const id = m.id ?? `${l.timestamp}${seen.size}`;
    const tools = (m.content ?? []).filter((b) => b.type === 'tool_use').map((b) => b.name ?? '?');
    const old = seen.get(id);
    if (old) old.tools.push(...tools);
    else seen.set(id, { at: Date.parse(l.timestamp), usage: m.usage, tools });
  }
  return [...seen.values()];
}

const poste = (tools: string[]): string => {
  if (tools.some((t) => ['Write', 'Edit', 'NotebookEdit'].includes(t))) return 'écriture (Write, Edit)';
  if (tools.some((t) => ['Read', 'Grep', 'Glob'].includes(t))) return 'lecture (Read, Grep)';
  if (tools.includes('Bash')) return 'commandes (tests, parcours)';
  if (tools.includes('Agent') || tools.includes('SendMessage')) return 'pilotage des sous-agents';
  return 'réflexion et réponses';
};

const add = (c: Count, u: Usage) => {
  c.lus += (u.input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0);
  c.cache += u.cache_read_input_tokens ?? 0;
  c.ecrits += u.output_tokens ?? 0;
  c.tours++;
};
const zero = (): Count => ({ lus: 0, cache: 0, ecrits: 0, tours: 0 });
const k = (n: number) => (n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1).replace('.', ',')} M` : n >= 10_000 ? `${Math.round(n / 1000)} k` : String(n));
const total = (c: Count) => c.lus + c.cache + c.ecrits;

const file = sessionFile();
const fin = arg('fin') ? Date.parse(arg('fin')!) : Date.now();
const etapes = (arg('etapes') ?? `Session@1970-01-01T00:00:00Z`).split(',').map((e) => {
  const at = e.lastIndexOf('@');
  return { nom: e.slice(0, at).trim(), debut: Date.parse(e.slice(at + 1)) };
});
const etapeDe = (t: number) => {
  if (t > fin) return null;
  let found: string | null = null;
  for (const e of etapes) if (t >= e.debut) found = e.nom;
  return found;
};

// étape → poste → compte
const table = new Map<string, Map<string, Count>>();
const bump = (etape: string, p: string, u: Usage) => {
  if (!table.has(etape)) table.set(etape, new Map());
  const m = table.get(etape)!;
  if (!m.has(p)) m.set(p, zero());
  add(m.get(p)!, u);
};
for (const t of turns(file)) {
  const e = etapeDe(t.at);
  if (e) bump(e, poste(t.tools), t.usage);
}
const subDir = join(file.replace(/\.jsonl$/, ''), 'subagents');
if (existsSync(subDir)) {
  for (const f of readdirSync(subDir).filter((x) => x.endsWith('.jsonl'))) {
    const metaFile = join(subDir, f.replace(/\.jsonl$/, '.meta.json'));
    const meta = existsSync(metaFile) ? (JSON.parse(readFileSync(metaFile, 'utf8')) as { description?: string; agentType?: string; model?: string }) : {};
    const ts = turns(join(subDir, f));
    if (!ts.length) continue;
    const e = etapeDe(Math.min(...ts.map((t) => t.at)));
    if (!e) continue;
    const nom = `sous-agent « ${meta.description ?? basename(f)} » (${meta.agentType ?? '?'}, ${meta.model ?? '?'})`;
    for (const t of ts) bump(e, nom, t.usage);
  }
}

const lignes = [
  `Jetons de la session ${basename(file, '.jsonl').slice(0, 8)} (lus = envoyés au modèle hors cache ; cache = relus du cache, environ 10 fois moins chers ; écrits = produits par le modèle).`,
  '',
  '| Étape | Poste | Tours | Lus | Cache | Écrits | Total |',
  '|---|---|---|---|---|---|---|',
];
let grand = zero();
for (const e of etapes.map((x) => x.nom)) {
  const m = table.get(e);
  if (!m) continue;
  const sum = zero();
  for (const [p, c] of [...m].sort((a, b) => total(b[1]) - total(a[1]))) {
    lignes.push(`| ${e} | ${p} | ${c.tours} | ${k(c.lus)} | ${k(c.cache)} | ${k(c.ecrits)} | ${k(total(c))} |`);
    sum.lus += c.lus; sum.cache += c.cache; sum.ecrits += c.ecrits; sum.tours += c.tours;
  }
  lignes.push(`| **${e}** | **total** | ${sum.tours} | ${k(sum.lus)} | ${k(sum.cache)} | ${k(sum.ecrits)} | **${k(total(sum))}** |`);
  grand = { lus: grand.lus + sum.lus, cache: grand.cache + sum.cache, ecrits: grand.ecrits + sum.ecrits, tours: grand.tours + sum.tours };
}
lignes.push('', `Total : ${k(total(grand))} jetons (${k(grand.lus)} lus, ${k(grand.cache)} relus du cache, ${k(grand.ecrits)} écrits).`);
console.log(lignes.join('\n'));
