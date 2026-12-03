/**
 * Élèves IA : les commandes utilisées par la skill « tester un cours avec des élèves ».
 *   npx tsx scripts/eleves/cli.ts preparer <courseId> --dossier <dir> [--graine <n>]
 *   npx tsx scripts/eleves/cli.ts pas --dossier <dir> --profil <fort|moyen|faible> [--reponse "<texte>"]
 *   npx tsx scripts/eleves/cli.ts messages --dossier <dir> <courseId> [--graine <n>]
 *   npx tsx scripts/eleves/cli.ts cours --dossier <dir> <courseId> [--graine <n>]   # cours.md : le cours en texte, pour le prof
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { courseRunItems, getCourse, seededRng } from '@pom/engine';
import { connaissances, PROFILS } from './connaissances';
import type { Profil } from './connaissances';
import { erreursTypiques } from './corriger';
import { bonneReponseCourante, pas } from './deroule';
import type { Session } from './deroule';
import { mesurer, moyenne } from './mesures';
import { etapeTexte, questionTexte } from './rendu';

function lireArgs(argv: string[]): { pos: string[]; opt: Record<string, string> } {
  const pos: string[] = [];
  const opt: Record<string, string> = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]!;
    if (a.startsWith('--')) {
      const v = argv[i + 1];
      if (v === undefined) throw new Error(`option ${a} sans valeur`);
      opt[a.slice(2)] = v;
      i++;
    } else pos.push(a);
  }
  return { pos, opt };
}

const liste = (xs: string[]): string => (xs.length ? xs.map((x) => `- ${x}`).join('\n') : '(rien)');

function preparer(courseId: string, dossier: string, graine: number): string {
  mkdirSync(dossier, { recursive: true });
  for (const p of PROFILS) {
    const k = connaissances(courseId, p, graine);
    writeFileSync(join(dossier, `connaissances-${p}.md`), `# Ce que tu sais (élève ${p})\n\n${liste(k.retenus)}\n`);
    writeFileSync(join(dossier, `oublies-${p}.md`), `# Ce que l'élève ${p} a oublié (pour le rapport, pas pour l'élève)\n\n${liste(k.oublies)}\n`);
    const s: Session = { courseId, graine, journal: [] };
    writeFileSync(join(dossier, `session-${p}.json`), JSON.stringify(s));
  }
  writeFileSync(join(dossier, 'mesures.json'), JSON.stringify({ cours: mesurer(courseId), moyenne: moyenne() }, null, 2));
  return `Prêt : ${dossier} (${courseId}, graine ${graine})`;
}

function unPas(dossier: string, profil: Profil, reponse: string | undefined): string {
  const f = join(dossier, `session-${profil}.json`);
  const s = JSON.parse(readFileSync(f, 'utf8')) as Session;
  if (reponse !== undefined) {
    s.journal.push(reponse);
    writeFileSync(f, JSON.stringify(s));
  }
  const p = pas(s);
  const out: string[] = [];
  if (p.retour) out.push(`Retour de l'appli :\n${p.retour}`, '');
  if (p.fini) {
    out.push('FIN — le cours est terminé.');
    return out.join('\n');
  }
  out.push(`Écran ${p.numero}${p.ecran.titre ? ` — ${p.ecran.titre}` : ''}`, p.ecran.texte, '', `Réponds : ${p.ecran.format ?? '« suite » pour continuer'}`);
  return out.join('\n');
}

function messages(dossier: string, courseId: string, graine: number): string {
  const course = getCourse(courseId);
  const out: string[] = [`# Messages d'erreur typiques — ${courseId}`, ''];
  for (const it of courseRunItems(course, seededRng(graine))) {
    if (it.type === 'question') {
      const es = erreursTypiques(course, it.question);
      if (!es.length) continue;
      out.push(`## ${it.itemId} (${it.question.kind})`, questionTexte(it, it.question).texte, '');
      for (const e of es) out.push(`- Réponse fausse : « ${e.reponse.replace(/\n/g, ' / ')} »`, `  Message : ${e.message.replace(/\n/g, ' ')}`);
      out.push('');
    } else
      it.steps?.forEach((s, k) => {
        if (s.action?.type !== 'trou') return;
        const a = s.action;
        out.push(`## ${it.itemId} étape ${k + 1} (trou)`, etapeTexte(s).texte, '');
        for (const [i, m] of Object.entries(a.errors)) out.push(`- Réponse fausse : « ${a.choices[Number(i)]} »`, `  Message : ${m}`);
        out.push('');
      });
  }
  const t = out.join('\n');
  mkdirSync(dossier, { recursive: true });
  writeFileSync(join(dossier, 'messages.md'), t);
  return t;
}

/** Le cours entier en texte, joué avec les bonnes réponses (le prof le lit sans le jouer). */
function coursTexte(dossier: string, courseId: string, graine: number): string {
  const s: Session = { courseId, graine, journal: [] };
  const out: string[] = [`# Le cours en texte — ${courseId} (graine ${graine})`, ''];
  let p = pas(s);
  while (!p.fini && s.journal.length < 500) {
    const r = bonneReponseCourante(s);
    out.push(`## Écran ${p.numero}${p.ecran.titre ? ` — ${p.ecran.titre}` : ''}`, p.ecran.texte, '');
    if (p.ecran.format) out.push(`Réponds : ${p.ecran.format}`, `Bonne réponse : ${r.replace(/\n/g, ' / ')}`);
    s.journal.push(r);
    p = pas(s);
    if (p.retour) out.push(`Retour de l'appli : ${p.retour}`);
    out.push('');
  }
  const t = out.join('\n');
  mkdirSync(dossier, { recursive: true });
  writeFileSync(join(dossier, 'cours.md'), t);
  return `Écrit : ${join(dossier, 'cours.md')}`;
}

export function commande(argv: string[]): string {
  const { pos, opt } = lireArgs(argv);
  const [cmd, ...reste] = pos;
  const dossier = opt.dossier;
  if (!dossier) throw new Error('--dossier manquant');
  const graine = Number(opt.graine ?? 1);
  if (cmd === 'preparer' && reste[0]) return preparer(reste[0], dossier, graine);
  if (cmd === 'pas') {
    const profil = opt.profil as Profil;
    if (!PROFILS.includes(profil)) throw new Error(`--profil : ${PROFILS.join(', ')}`);
    return unPas(dossier, profil, opt.reponse);
  }
  if (cmd === 'messages' && reste[0]) return messages(dossier, reste[0], graine);
  if (cmd === 'cours' && reste[0]) return coursTexte(dossier, reste[0], graine);
  throw new Error('usage : preparer <courseId> | pas --profil <p> [--reponse "…"] | messages <courseId> | cours <courseId>, avec --dossier <dir>');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    console.log(commande(process.argv.slice(2)));
  } catch (e) {
    console.error((e as Error).message);
    process.exit(1);
  }
}
