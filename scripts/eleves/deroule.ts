/**
 * Élèves IA : le cours déroulé comme l'appli, un pas à la fois.
 * Une session = { courseId, graine, journal } ; tout est rejoué depuis le début à chaque pas (pas d'état caché).
 */
import { answer, courseRunItems, createActivity, current, explanationDone, getCourse, seededRng } from '@pom/engine';
import type { ActivityState, CourseDef } from '@pom/engine';
import { bonneReponse, bonneReponseEtape, corrigerEtape, corrigerQuestion } from './corriger';
import { apresEtape, apresReponse, explicationTexte, questionTexte } from './rendu';
import type { EcranTexte } from './rendu';

export interface Session {
  courseId: string;
  graine: number;
  journal: string[];
}

export interface Pas {
  ecran: EcranTexte;
  /** Numéro de l'écran (une réponse illisible ou fausse à une étape ne le change pas). */
  numero: number;
  /** Ce que l'appli a affiché après la réponse précédente ; null au début ou après « suite ». */
  retour: string | null;
  /** La réponse précédente était juste (null : pas de réponse, ou écran sans question). */
  juste: boolean | null;
  fini: boolean;
  /** L'écran de l'appli (une explication garde le même identifiant pour toutes ses étapes). */
  itemId: string | null;
}

const FIN: EcranTexte = { titre: 'Fin', texte: 'Le cours est terminé.', format: null };

interface Etat {
  course: CourseDef;
  act: ActivityState;
  /** Étape en cours dans l'écran d'explication. */
  k: number;
  numero: number;
}

function demarrer(s: Session): Etat {
  const course = getCourse(s.courseId);
  const items = courseRunItems(course, seededRng(s.graine));
  const act = createActivity('cours', items, { activityId: `eleve-ia-${s.courseId}`, rng: seededRng(s.graine + 7919) });
  return { course, act, k: 0, numero: 1 };
}

function ecranCourant(e: Etat): { ecran: EcranTexte; itemId: string | null } {
  const c = current(e.act);
  if (!c) return { ecran: FIN, itemId: null };
  if (c.type === 'explication') return { ecran: explicationTexte(c.item)[e.k]!, itemId: c.item.itemId };
  return { ecran: questionTexte(c.item, c.question), itemId: c.item.itemId };
}

const joindre = (...xs: (string | null | undefined)[]): string | null => {
  const t = xs.filter((x): x is string => !!x && x.trim() !== '').join('\n');
  return t === '' ? null : t;
};

/** Applique une réponse ; renvoie le retour affiché et si elle était juste. */
function repondre(e: Etat, reponse: string): { retour: string | null; juste: boolean | null } {
  const c = current(e.act);
  if (!c) return { retour: null, juste: null };
  if (c.type === 'explication') {
    const ecrans = explicationTexte(c.item);
    const step = c.item.steps?.[e.k];
    let retour: string | null = null;
    let juste: boolean | null = null;
    if (ecrans[e.k]!.format !== null && step) {
      const v = corrigerEtape(step, reponse);
      if (!v.juste) return { retour: v.texte, juste: false };
      retour = joindre('Juste.', apresEtape(step));
      juste = true;
    }
    e.numero++;
    if (e.k + 1 < ecrans.length) e.k++;
    else {
      e.act = explanationDone(e.act, 0).state;
      e.k = 0;
    }
    return { retour, juste };
  }
  const v = corrigerQuestion(e.course, c.question, reponse);
  if (!v.fini || !v.outcome) return { retour: v.texte, juste: false };
  e.act = answer(e.act, v.outcome, 0).state;
  e.numero++;
  return { retour: joindre(v.texte, apresReponse(c.item)), juste: v.juste };
}

function rejouer(s: Session): { e: Etat; retour: string | null; juste: boolean | null } {
  const e = demarrer(s);
  let dernier: { retour: string | null; juste: boolean | null } = { retour: null, juste: null };
  for (const r of s.journal) dernier = repondre(e, r);
  return { e, ...dernier };
}

export function pas(s: Session): Pas {
  const { e, retour, juste } = rejouer(s);
  const { ecran, itemId } = ecranCourant(e);
  return { ecran, numero: e.numero, retour, juste, fini: current(e.act) === null, itemId };
}

/** La bonne réponse à l'écran courant (tests, essais à la main). */
export function bonneReponseCourante(s: Session): string {
  const { e } = rejouer(s);
  const c = current(e.act);
  if (!c) return 'suite';
  if (c.type === 'explication') {
    const step = c.item.steps?.[e.k];
    return step ? bonneReponseEtape(step) : 'suite';
  }
  return bonneReponse(c.question);
}
