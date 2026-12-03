/**
 * Élèves IA : ce que chaque élève sait en arrivant au cours.
 * Les acquis des cours précédents (`acquis.md`) : le fort en retient 90 %, le moyen 50 %, le faible 25 % (plus le collège).
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { MODULES, seededRng } from '@pom/engine';

export type Profil = 'fort' | 'moyen' | 'faible';
export const PROFILS: Profil[] = ['fort', 'moyen', 'faible'];
export const RETENU: Record<Profil, number> = { fort: 0.9, moyen: 0.5, faible: 0.25 };

const RACINE = join(import.meta.dirname, '..', '..', 'docs', 'modules');
const dossiersModules = (): string[] => readdirSync(RACINE).filter((d) => /^\d\d-/.test(d)).sort();

/** Les cours du tableau « Les cours dans l'ordre » d'un module.md (2e colonne, entre accents graves). */
function coursDuModule(dossier: string): string[] {
  const f = join(RACINE, dossier, 'module.md');
  if (!existsSync(f)) return [];
  return [...readFileSync(f, 'utf8').matchAll(/^\|\s*\d+\s*\|\s*`([^`]+)`/gm)].map((m) => m[1]!);
}

/** MODULES (l'appli) d'abord, puis les tableaux des module.md, sans doublon. */
export function ordreDesCours(): string[] {
  const ids = [...MODULES.flatMap((m) => m.courseIds), ...dossiersModules().flatMap(coursDuModule)];
  return [...new Set(ids)];
}

function sections(courseId: string): { sais: string[]; mots: string[] } {
  for (const d of dossiersModules()) {
    const f = join(RACINE, d, courseId, 'acquis.md');
    if (!existsSync(f)) continue;
    const res = { sais: [] as string[], mots: [] as string[] };
    let cur: string[] | null = null;
    for (const l of readFileSync(f, 'utf8').split('\n')) {
      if (/^##\s+Je sais faire/i.test(l)) cur = res.sais;
      else if (/^##\s+Mots nouveaux/i.test(l)) cur = res.mots;
      else if (/^#/.test(l)) cur = null;
      else if (cur && /^-\s+/.test(l)) cur.push(l.replace(/^-\s+/, '').trim());
    }
    return res;
  }
  return { sais: [], mots: [] };
}

/** Lignes « Je sais faire » puis « Mots nouveaux » ; [] si le cours n'a pas d'acquis.md. */
export function acquisDuCours(courseId: string): string[] {
  const s = sections(courseId);
  return [...s.sais, ...s.mots];
}

export function notionsDuCours(courseId: string): number {
  return sections(courseId).sais.length;
}

export function connaissances(courseId: string, profil: Profil, graine: number): { retenus: string[]; oublies: string[] } {
  const ordre = ordreDesCours();
  const i = ordre.indexOf(courseId);
  if (i < 0) throw new Error(`connaissances : cours « ${courseId} » absent de l'ordre des cours`);
  const tout = ordre.slice(0, i).flatMap(acquisDuCours);
  const n = Math.round(RETENU[profil] * tout.length);
  // Tirage reproductible : Fisher-Yates sur les indices, puis on garde l'ordre des cours.
  const rng = seededRng(graine * 31 + PROFILS.indexOf(profil));
  const idx = tout.map((_, k) => k);
  for (let k = idx.length - 1; k > 0; k--) {
    const j = Math.floor(rng() * (k + 1));
    [idx[k], idx[j]] = [idx[j]!, idx[k]!];
  }
  const gardes = new Set(idx.slice(0, n));
  return { retenus: tout.filter((_, k) => gardes.has(k)), oublies: tout.filter((_, k) => !gardes.has(k)) };
}
