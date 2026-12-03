/** Élèves IA : le dosage d'un cours (écrans, mots, questions, notions), à comparer à la moyenne des cours. */
import { courseRunItems, ESSAIS, getCourse, MODULES, seededRng } from '@pom/engine';
import { notionsDuCours } from './connaissances';
import { explicationTexte, questionTexte } from './rendu';

export interface Mesures {
  ecrans: number;
  mots: number;
  questions: number;
  /** Lignes « Je sais faire » de l'acquis.md (0 si absent). */
  notions: number;
}

export function mesurer(courseId: string): Mesures {
  const items = courseRunItems(getCourse(courseId), seededRng(1));
  const ecrans = items.flatMap((it) => (it.type === 'question' ? [questionTexte(it, it.question)] : explicationTexte(it)));
  const mots = ecrans.reduce((n, e) => n + (e.titre + ' ' + e.texte).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length, 0);
  return { ecrans: ecrans.length, mots, questions: items.filter((i) => i.type === 'question').length, notions: notionsDuCours(courseId) };
}

/** Moyenne sur tous les cours de l'appli (MODULES et Essais) ; notions : sur les cours qui ont un acquis.md. */
export function moyenne(): Mesures {
  const ms = [...MODULES.flatMap((m) => m.courseIds), ...ESSAIS.courseIds].map(mesurer);
  const moy = (xs: number[]): number => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : 0);
  return {
    ecrans: moy(ms.map((m) => m.ecrans)),
    mots: moy(ms.map((m) => m.mots)),
    questions: moy(ms.map((m) => m.questions)),
    notions: moy(ms.filter((m) => m.notions > 0).map((m) => m.notions)),
  };
}
