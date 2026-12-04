// Cours 3 — Diviser des deux côtés (ax = c), déroulé guidé (2026-11-26). Fiche : docs/modules/02-equations-inequations/equations-diviser/fiche.md.
import { rat } from '../../math/rational';
import type { Rng } from '../../rng';
import type { Outcome, Question } from '../../exercises/types';
import type { CourseDef, ErrorDef, EtapeStep, Exercise, LessonPart, Level } from '../types';
import {
  M, NOT_COUNTED_GUESS, NOT_COUNTED_UNDERSTAND, SIGN_CLASSES, annonceFin, buildErrors, choix, decouverte, draw, etapes, exemple,
  explanation, hl, intOf, is, lecon, linesScene, options3, redraw, signs, small, step, texted, toks, trouOf,
} from '../calculs/shared';
import { EQ_MODULE_ID, coefText, lin, lineQuestions, paramsOf, paren, parenL, resoudreQ, sgn, textOfEx, latexOfEx } from './lineaire';

const ID = 'equations-diviser';
const RULE = 'Le nombre devant x multiplie x. Pour trouver x, je divise les deux membres par ce nombre, avec son signe.';

// ——— Générateur : ax = c, a et x entiers (2 à 9, puis 12, puis 15 en valeur absolue), jamais 0 ni 1 ———
type Range = [number, number];
const RANGE: Record<Level, Range> = { 1: [2, 9], 2: [2, 12], 3: [2, 15] };
function generate(level: Level, rng: Rng): Exercise {
  const [aNeg, xNeg] = signs(rng);
  const a = (aNeg ? -1 : 1) * draw(rng, RANGE[level]);
  const x = (xNeg ? -1 : 1) * draw(rng, RANGE[level]);
  return lin(ID, level, a, 0, a * x);
}
/** ax = c avec x choisi : l'exemple d'un écran. */
const eq3 = (a: number, x: number): Exercise => lin(ID, 1, a, 0, a * x);

function resolution(ex: Exercise): string[] {
  const { a, c } = paramsOf(ex);
  return [latexOfEx(ex), `${a}x \\div ${parenL(a)} = ${c} \\div ${parenL(a)}`, `x = ${intOf(ex.answer)}`];
}
const divided = (ex: Exercise): string => {
  const { a, c } = paramsOf(ex);
  return `x = ${sgn(c)} ÷ ${paren(a)} = ${sgn(intOf(ex.answer))}`;
};

// ——— Erreurs reconnues ———
const R1 = 'Défaire une multiplication';
const R2 = 'Le signe du nombre devant x';
const R3 = 'Vérifier en remplaçant';
const RULES: Record<string, NonNullable<ErrorDef['rule']>> = {
  'soustraire-coef': { n: 1, label: R1, partIndex: 1 },
  'multiplier-coef': { n: 1, label: R1, partIndex: 1 },
  'signe-oublie': { n: 2, label: R2, partIndex: 4 },
};
const xOf = (ex: Exercise): number => intOf(ex.answer);
const errors: ErrorDef[] = buildErrors(
  [
    {
      id: 'soustraire-coef',
      family: 'calcul',
      detect: (ex, given) => is(given, paramsOf(ex).c - paramsOf(ex).a),
      text: (ex) =>
        `Tu as soustrait le nombre devant x. Mais ${coefText(paramsOf(ex).a)} veut dire ${paren(paramsOf(ex).a)} × x : on divise les deux membres par ${paren(paramsOf(ex).a)}. ${divided(ex)}.`,
      draw: (level, rng) => redraw(() => generate(level, rng), () => true),
      sample: (ex) => paramsOf(ex).c - paramsOf(ex).a,
    },
    {
      id: 'multiplier-coef',
      family: 'calcul',
      detect: (ex, given) => is(given, paramsOf(ex).c * paramsOf(ex).a),
      text: (ex) =>
        `Tu as multiplié. Mais ${coefText(paramsOf(ex).a)} veut dire ${paren(paramsOf(ex).a)} × x : l'opération contraire d'une multiplication est la division. On divise les deux membres par ${paren(paramsOf(ex).a)}. ${divided(ex)}.`,
      draw: (level, rng) => redraw(() => generate(level, rng), () => true),
      sample: (ex) => paramsOf(ex).c * paramsOf(ex).a,
    },
    {
      id: 'signe-oublie',
      family: 'signe',
      detect: (ex, given) => is(given, -xOf(ex)),
      text: (ex) => {
        const { a, c } = paramsOf(ex);
        const same = c < 0 === a < 0;
        return `Le signe est faux. On divise ${sgn(c)} par ${paren(a)} : ${same ? 'les deux nombres ont le même signe, donc le résultat est positif' : 'les signes sont contraires, donc le résultat est négatif'}. Le bon résultat est x = ${sgn(xOf(ex))}.`;
      },
      draw: (level, rng) => redraw(() => generate(level, rng), (ex) => paramsOf(ex).a < 0 || paramsOf(ex).c < 0),
      sample: (ex) => -xOf(ex),
    },
  ],
  resolution,
).map((e): ErrorDef => ({ ...e, rule: RULES[e.id] as NonNullable<ErrorDef['rule']> }));

// ——— Retours d'erreur des questions qui comptent (saisie de x et case « x = ▢ ») ———
const OTHER = (ex: Exercise): string =>
  `Pour trouver x dans ${textOfEx(ex)}, on divise les deux membres par ${paren(paramsOf(ex).a)} : ${divided(ex)}.`;

function feedbackText(q: Question, o: Outcome): string | null {
  if (o.unfinished || o.errorFamily === 'ecriture' || o.correct) return null;
  if (q.kind !== 'saisie' && !(q.kind === 'trou' && q.promptLatex === 'x = \\square')) return null;
  const g = Number(o.given.replace(/−/g, '-'));
  const e = Number.isInteger(g) ? errors.find((x) => x.detect(q.ex, rat(g))) : undefined;
  return e ? e.explain(q.ex).rule : OTHER(q.ex);
}

// ——— Leçon : 8 écrans avant l'annonce de la fin (déroulé guidé), réécrite le 2026-12-03 avec d'autres cas ———
const REGLE1 = '**Le nombre devant x multiplie x. Pour trouver x, je divise les deux membres par ce nombre.**';
const REGLE2 = '**Je divise avec le signe du nombre devant x. Même signe : le résultat est positif. Signes contraires : le résultat est négatif.**';
const REGLE3 = '**Je vérifie : je remplace x par ma réponse. Je dois retrouver le membre de droite.**';

// 0 — Accroche : une question pour deviner (ne compte pas)
const guess = choix(
  eq3(4, 5),
  'À ton avis, quel nombre cache x dans 4x = 20 ?',
  options3(
    ['16', 'Tu as retiré 4 de 20. Mais 4x veut dire 4 × x, pas 4 + x.'],
    ['5', 'Oui : 4 × 5 = 20. Le cours te donne une méthode qui marche à coup sûr.'],
    ['80', '80, c’est 20 × 4. Mais 4 × 80 ne fait pas 20.'],
  ),
  1,
  '4x = 20',
);

// 1 — Règle 1 : x est le poids d'un sac, on partage le poids total
const idee: EtapeStep[] = [
  step('Quatre sacs identiques pèsent 20 kilos en tout. Le poids d’un sac est x : on écrit **4x = 20**.', {
    scene: linesScene([hl('4x'), ' = 20']),
  }),
  step('Pour connaître le poids d’un seul sac, on partage 20 en 4 parts égales.', {
    scene: linesScene(['4x = 20']),
    after: linesScene(['4x = 20'], [hl('4x ÷ 4 = 20 ÷ 4')]),
    action: trouOf('Pour partager en 4, on [ ? ] les deux membres par 4.', ['divise', 'soustrait', 'multiplie'], 0, {
      1: 'Soustraire 4 enlèverait 4 à chaque membre, sans rien partager. Pour partager en 4, on divise.',
      2: 'Multiplier par 4 ferait 16x = 80 : les sacs seraient plus lourds. Pour partager en 4, on divise.',
    }),
  }),
  step('4x veut dire **4 fois x**. Pour retrouver x, on fait l’inverse de « fois 4 » : on divise par 4. Avec 4 × x ÷ 4, le 4 s’en va : on retrouve x. Donc x = 20 ÷ 4 = 5.', {
    scene: linesScene(['4x = 20'], ['4x ÷ 4 = 20 ÷ 4'], ['x = 5']),
    rule: { n: 1, text: REGLE1 },
  }),
];

// 3 — Comparer : le 5 multiplie x, ou s'ajoute à x (cours précédent) : diviser ou retirer
const compareQ = choix(
  eq3(5, 4),
  'Dans quelle équation divise-t-on par 5 ?',
  options3(
    ['Dans A, 5x = 20', 'Oui : dans A, 5 multiplie x, on le défait en divisant.'],
    ['Dans B, x + 5 = 20', 'Dans B, 5 est ajouté à x : on le retire, on ne divise pas.'],
    ['Dans les deux', 'Non : une addition se défait en retirant, une multiplication en divisant.'],
  ),
  0,
);

// 4 — Règle 2 : le signe du nombre devant x
const regle2: EtapeStep[] = [
  step(`Dans **${M}3x = 12**, le nombre devant x est négatif : on divise par ${M}3, avec son signe.`, {
    scene: linesScene([hl(`${M}3`), 'x = 12']),
  }),
  step(`12 ÷ (${M}3) : un nombre positif divisé par un négatif donne un résultat négatif.`, {
    scene: linesScene([`${M}3x = 12`], [`${M}3x ÷ (${M}3) = 12 ÷ (${M}3)`]),
    after: linesScene([`${M}3x = 12`], [`${M}3x ÷ (${M}3) = 12 ÷ (${M}3)`], ['x = ', hl(`${M}4`)]),
    action: trouOf(`12 ÷ (${M}3) : les signes sont contraires, donc x est [ ? ].`, ['négatif', 'positif'], 0, {
      1: `Des signes contraires donnent un résultat négatif : 12 ÷ (${M}3) = ${M}4, et ${M}3 × (${M}4) = 12.`,
    }),
  }),
  step(`Pareil ici : ${M}3 × x ÷ (${M}3), le ${M}3 s’en va, on retrouve x. Donc x = 12 ÷ (${M}3) = ${M}4.`, {
    scene: linesScene([`${M}3x = 12`], [`${M}3x ÷ (${M}3) = 12 ÷ (${M}3)`], [`x = ${M}4`]),
    rule: { n: 2, text: REGLE2 },
  }),
];

// 6 — Règle 3 : vérifier en remplaçant (reprise du cours « Tester si un nombre est solution »)
const verifier: EtapeStep[] = [
  step(`On a trouvé x = ${M}7 pour ${M}4x = 28. Pour être sûr, on **remplace x** dans l’équation de départ.`, {
    scene: linesScene([`${M}4x = 28`], [`x = ${M}7`]),
  }),
  step(`On calcule ${M}4 × (${M}7). On doit retrouver 28.`, {
    scene: linesScene([`${M}4x = 28`], [`${M}4 × (${M}7) = ?`]),
    after: linesScene([`${M}4x = 28`], [`${M}4 × (${M}7) = `, hl('28')]),
    action: trouOf(`${M}4 × (${M}7) : deux nombres négatifs, le résultat est [ ? ].`, [`${M}28`, '28', `${M}11`], 1, {
      0: `Deux nombres négatifs ont un produit positif : 4 × 7 = 28, sans signe moins.`,
      2: `${M}11, c’est ${M}4 + (${M}7) : tu as additionné. Ici, on multiplie.`,
    }),
  }),
  step(undefined, {
    scene: linesScene([`${M}4 × (${M}7) = 28`], ['On retrouve 28.']),
    rule: { n: 3, text: REGLE3 },
  }),
];

const exGuide = eq3(-6, 7); // −6x = −42, x = 7

const parts: LessonPart[] = [
  texted(decouverte(guess), {
    title: 'Diviser des deux côtés',
    intro: ['Dans 4x = 20, le 4 est devant x : 4x veut dire 4 × x.', 'Tu vas trouver x en faisant **la même opération des deux côtés**.'],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(R1, idee),
  lecon(
    small(eq3(8, 7), '8x = 56', 'Dans 8x = 56, que vaut x ?', [
      ['x = 48', '48, c’est 56 − 8 : tu as soustrait. 8x veut dire 8 × x, on divise les deux membres par 8.'],
      ['x = 7', 'Oui : on divise les deux membres par 8, et 56 ÷ 8 = 7.'],
      ['x = 448', '448, c’est 56 × 8 : tu as multiplié. On divise les deux membres par 8.'],
    ], 1),
  ),
  texted(decouverte(compareQ), {
    title: 'Comparer deux cas',
    intro: ['Ces deux équations se ressemblent : regarde comment 5 est écrit à côté de x.'],
    mention: NOT_COUNTED_UNDERSTAND,
    compare: {
      a: { label: 'Équation A', latex: '5x = 20' },
      b: { label: 'Équation B', latex: 'x + 5 = 20' },
      note: '',
      inPlace: true,
      highlight: { a: toks(hl('5x'), ' = 20'), b: toks('x ', hl('+ 5'), ' = 20') },
      after: ['Dans A, 5 multiplie x : on divise par 5, x = 20 ÷ 5 = 4.', 'Dans B, 5 est ajouté à x : on retire 5, x = 20 − 5 = 15.'],
    },
  }),
  etapes(R2, regle2),
  lecon(
    small(eq3(6, -3), `6x = ${M}18`, `Dans 6x = ${M}18, que vaut x ?`, [
      [`x = ${M}24`, `${M}24, c’est ${M}18 − 6 : tu as soustrait. On divise les deux membres par 6.`],
      ['x = 3', `${M}18 est négatif et 6 est positif : les signes sont contraires, donc x est négatif.`],
      [`x = ${M}3`, `Oui : ${M}18 ÷ 6, les signes sont contraires, donc x est négatif : ${M}3.`],
    ], 2),
  ),
  etapes(R3, verifier),
  texted(exemple({ ...resoudreQ(exGuide), guided: true } as Question), {
    title: 'On le fait ensemble',
    subtitle: `Résous ${M}6x = ${M}42. À chaque ligne, une aide te dit quoi faire.`,
  }),
  annonceFin(),
];

export const equationsDiviser: CourseDef = {
  id: ID,
  moduleId: EQ_MODULE_ID,
  order: 3,
  title: 'Diviser des deux côtés',
  shortTitle: 'Diviser',
  rule: RULE,
  parts,
  // pas de série de pratique : la pastille s'arrête avant l'exemple guidé
  lessonLength: parts.findIndex((p) => p.type === 'question' && p.activity === 'exemple'),
  unePhrase: true,
  // « resoudre » : l'élève écrit ses lignes (décision du 2026-11-26)
  endExercises: { count: 5, kind: 'saisie', mix: ['resoudre', 'resoudre', 'resoudre', 'resoudre', 'resoudre'] },
  generate,
  errors,
  generalExplanation: (ex) => explanation(RULE, resolution(ex)),
  resolution,
  classes: SIGN_CLASSES,
  expectInteger: true,
  // « saisie » (x = ▢) et « resoudre » (À toi de résoudre) en révision et en entraînement ; 3 formats pour que la révision garde 3 questions
  formats: ['saisie', 'resoudre', 'resoudre'],
  customQuestion: lineQuestions(generate, () => errors),
  feedbackText,
  memo: {
    rule: RULE,
    ruleBullets: [
      'Le nombre devant x multiplie x : on divise les deux membres par ce nombre.',
      'On garde son signe : même signe, le résultat est positif ; signes contraires, le résultat est négatif.',
      'On vérifie en remplaçant x par la réponse.',
    ],
    examples: [`3x = 12 : 3x ÷ 3 = 12 ÷ 3, donc x = 4`, `${M}2x = 6 : ${M}2x ÷ (${M}2) = 6 ÷ (${M}2), donc x = ${M}3`],
    mistake: { wrong: '3x = 12, donc x = 12 − 3 = 9', why: '3x veut dire **3 × x** : une multiplication se défait en **divisant**, pas en soustrayant.' },
    tip: 'Écris la ligne « ÷ a » sous les deux membres, puis calcule chaque côté.',
  },
};
