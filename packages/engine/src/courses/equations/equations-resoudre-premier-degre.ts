// Cours 4 — Résoudre ax + b = c, déroulé guidé (2026-11-26). Fiche : docs/modules/02-equations-inequations/equations-resoudre-premier-degre/fiche.md.
import { rat } from '../../math/rational';
import type { Rng } from '../../rng';
import type { Outcome, Question } from '../../exercises/types';
import type { CourseDef, ErrorDef, EtapeStep, Exercise, LessonPart, Level } from '../types';
import {
  M, NOT_COUNTED_GUESS, NOT_COUNTED_UNDERSTAND, SIGN_CLASSES, annonceFin, buildErrors, chance, choix, decouverte, draw, etapes,
  exemple, explanation, hl, intOf, is, lecon, linesScene, options3, redraw, small, step, texted, toks, trouOf,
} from '../calculs/shared';
import {
  EQ_MODULE_ID, coefText, latexOfEx, lin, lineQuestions, paramsOf, paren, parenL, resoudreQ, sgn, textOfEx,
} from './lineaire';

const ID = 'equations-resoudre-premier-degre';
const RULE = "Pour résoudre une équation comme 2x + 3 = 7, j'enlève d'abord le nombre seul des deux côtés, puis je divise les deux membres par le nombre devant x.";

// ——— Générateur : ax + b = c, x entier non nul, c jamais 0 ; le niveau agrandit a, b et x ———
type Range = [number, number];
const SPEC: Record<Level, { a: Range; b: Range; x: Range }> = {
  1: { a: [2, 5], b: [1, 9], x: [1, 9] },
  2: { a: [2, 9], b: [1, 20], x: [1, 12] },
  3: { a: [2, 12], b: [1, 30], x: [1, 15] },
};
function generate(level: Level, rng: Rng): Exercise {
  const s = SPEC[level];
  return redraw(
    () => {
      const a = (chance(rng, 0.25) ? -1 : 1) * draw(rng, s.a);
      const b = (chance(rng, 0.5) ? -1 : 1) * draw(rng, s.b);
      const x = (chance(rng, 0.5) ? -1 : 1) * draw(rng, s.x);
      return lin(ID, level, a, b, a * x + b);
    },
    (ex) => paramsOf(ex).c !== 0,
  );
}
/** ax + b = c avec a, b et x choisis : l'exemple d'un écran. */
const eq4 = (a: number, b: number, x: number): Exercise => lin(ID, 1, a, b, a * x + b);

const xOf = (ex: Exercise): number => intOf(ex.answer);
/** « on retire 3 » ou « on ajoute 4 » : ce qu'on fait pour enlever b. */
const removeText = (b: number): string => (b > 0 ? `on retire ${b}` : `on ajoute ${-b}`);
const opSign = (b: number): string => (b > 0 ? '-' : '+');
/** « retirer 3 » ou « ajouter 4 » : ce qu'il faut faire pour enlever b (à l'infinitif, après « il faut »). */
const removeInf = (b: number): string => (b > 0 ? `retirer ${b}` : `ajouter ${-b}`);

function resolution(ex: Exercise): string[] {
  const { a, b, c } = paramsOf(ex);
  const bb = Math.abs(b);
  return [
    latexOfEx(ex),
    `${a}x ${b > 0 ? '+' : '-'} ${bb} ${opSign(b)} ${bb} = ${c} ${opSign(b)} ${bb}`,
    `${a}x = ${c - b}`,
    `${a}x \\div ${parenL(a)} = ${c - b} \\div ${parenL(a)}`,
    `x = ${xOf(ex)}`,
  ];
}
const steps = (ex: Exercise): string => {
  const { a, b, c } = paramsOf(ex);
  return `${removeText(b)} des deux côtés : ${coefText(a)} = ${sgn(c - b)}, puis on divise les deux membres par ${paren(a)} : x = ${sgn(xOf(ex))}`;
};

// ——— Erreurs reconnues ———
const R1 = "D'abord, enlever le nombre seul";
const R2 = 'Ensuite, diviser par le nombre devant x';
const R3 = 'Vérifier en remplaçant';
const RULES: Record<string, NonNullable<ErrorDef['rule']>> = {
  'oublier-diviser': { n: 2, label: R2, partIndex: 4 },
  'signe-b-garde': { n: 1, label: R1, partIndex: 1 },
  'diviser-avant': { n: 1, label: R1, partIndex: 1 },
  'signe-oublie': { n: 2, label: R2, partIndex: 4 },
};
/** Aucune réponse ne vaut ça : l'erreur ne s'applique pas à cette équation (division qui ne tombe pas juste). */
const NO = 1e9;
const whole = (n: number, d: number): number => (Number.isInteger(n / d) ? n / d : NO);
const errors: ErrorDef[] = buildErrors(
  [
    {
      id: 'oublier-diviser',
      family: 'calcul',
      detect: (ex, given) => is(given, paramsOf(ex).c - paramsOf(ex).b),
      text: (ex) => {
        const { a, b, c } = paramsOf(ex);
        return `Tu t'es arrêté à ${coefText(a)} = ${sgn(c - b)} : il reste à diviser les deux membres par ${paren(a)}. x = ${sgn(c - b)} ÷ ${paren(a)} = ${sgn(xOf(ex))}.`;
      },
      draw: (level, rng) => generate(level, rng),
      sample: (ex) => paramsOf(ex).c - paramsOf(ex).b,
    },
    {
      id: 'signe-b-garde',
      family: 'calcul',
      detect: (ex, given) => is(given, whole(paramsOf(ex).c + paramsOf(ex).b, paramsOf(ex).a)),
      text: (ex) => {
        const { a, b, c } = paramsOf(ex);
        return `Il faut ${removeInf(b)} des deux côtés : à droite, ${sgn(c)} ${b > 0 ? '−' : '+'} ${Math.abs(b)} = ${sgn(c - b)}, et non ${sgn(c)} ${b > 0 ? '+' : '−'} ${Math.abs(b)}. Ensuite on divise par ${paren(a)} : x = ${sgn(xOf(ex))}.`;
      },
      draw: (level, rng) =>
        redraw(() => generate(level, rng), (ex) => whole(paramsOf(ex).c + paramsOf(ex).b, paramsOf(ex).a) !== NO),
      sample: (ex) => whole(paramsOf(ex).c + paramsOf(ex).b, paramsOf(ex).a),
    },
    {
      id: 'diviser-avant',
      family: 'calcul',
      detect: (ex, given) => is(given, whole(paramsOf(ex).c, paramsOf(ex).a) === NO ? NO : whole(paramsOf(ex).c, paramsOf(ex).a) - paramsOf(ex).b),
      text: (ex) => {
        const { a, b, c } = paramsOf(ex);
        return `Tu as divisé seulement ${sgn(c)} par ${paren(a)}. D'abord, il faut ${removeInf(b)} des deux côtés : ${coefText(a)} = ${sgn(c - b)}. Ensuite on divise les deux membres par ${paren(a)} : x = ${sgn(xOf(ex))}.`;
      },
      draw: (level, rng) => redraw(() => generate(level, rng), (ex) => whole(paramsOf(ex).c, paramsOf(ex).a) !== NO),
      sample: (ex) => (whole(paramsOf(ex).c, paramsOf(ex).a) === NO ? NO : whole(paramsOf(ex).c, paramsOf(ex).a) - paramsOf(ex).b),
    },
    {
      id: 'signe-oublie',
      family: 'signe',
      detect: (ex, given) => is(given, -xOf(ex)),
      text: (ex) => {
        const { a, b, c } = paramsOf(ex);
        const same = c - b < 0 === a < 0;
        return `Une fois le nombre seul enlevé, on divise ${sgn(c - b)} par ${paren(a)} : ${same ? 'les deux nombres ont le même signe, donc x est positif' : 'les signes sont contraires, donc x est négatif'}. Le bon résultat est x = ${sgn(xOf(ex))}.`;
      },
      draw: (level, rng) => redraw(() => generate(level, rng), (ex) => paramsOf(ex).a < 0 || paramsOf(ex).c - paramsOf(ex).b < 0),
      sample: (ex) => -xOf(ex),
    },
  ],
  resolution,
).map((e): ErrorDef => ({ ...e, rule: RULES[e.id] as NonNullable<ErrorDef['rule']> }));

// ——— Retours d'erreur des questions qui comptent (saisie de x, cases « x = ▢ » et « ax = ▢ ») ———
const OTHER = (ex: Exercise): string => `Pour résoudre ${textOfEx(ex)} : ${steps(ex)}.`;

function feedbackText(q: Question, o: Outcome): string | null {
  if (o.unfinished || o.errorFamily === 'ecriture' || o.correct) return null;
  if (q.kind === 'trou' && q.promptLatex !== 'x = \\square') {
    const { a, b, c } = paramsOf(q.ex);
    // la case « ax = ▢ » : le membre de droite après avoir enlevé b
    if (q.promptLatex !== `${a}x = \\square`) return null;
    return `Il faut ${removeInf(b)} des deux côtés. À droite : ${sgn(c)} ${b > 0 ? '−' : '+'} ${Math.abs(b)} = ${sgn(c - b)}.`;
  }
  if (q.kind !== 'saisie' && q.kind !== 'trou') return null;
  const g = Number(o.given.replace(/−/g, '-'));
  const e = Number.isInteger(g) ? errors.find((x) => x.detect(q.ex, rat(g))) : undefined;
  return e ? e.explain(q.ex).rule : OTHER(q.ex);
}

// ——— Leçon : 8 écrans avant l'annonce de la fin (déroulé guidé, 2026-11-26 ; relecture du 2026-12-03) ———
const REGLE1 = '**Je commence par enlever le nombre seul, des deux côtés.**';
const REGLE2 = '**Ensuite, je divise les deux membres par le nombre devant x, avec son signe.**';
const REGLE3 = '**Je vérifie : je remplace x par ma réponse dans l’équation de départ. Je dois retrouver le membre de droite.**';

// 0 — Accroche : une question pour deviner (ne compte pas)
const guess = choix(
  eq4(2, 3, 2),
  'À ton avis, combien vaut x ?',
  options3(
    ['4', "4, c'est 7 − 3 : il reste une étape. 2 × 4 + 3 = 11, pas 7. Le cours t'explique l'étape qui manque."],
    ['2', 'Bonne intuition : 2 × 2 + 3 = 7. Le cours te montre comment le trouver à coup sûr, même avec des nombres plus grands.'],
    ['5', "5, c'est 7 − 2. Mais 2x veut dire 2 × x, et 2 × 5 + 3 = 13. Le cours t'explique quoi faire."],
  ),
  1,
  '2x + 3 = 7',
);

// 1 — Règle 1 : d'abord le nombre seul (reprise du cours « Retirer ou ajouter le même nombre des deux côtés »)
const idee: EtapeStep[] = [
  step('Dans 2x + 3 = 7, le 3 est **seul** : il n’est pas devant x. On l’appelle **le nombre seul**.', {
    scene: linesScene(['2x ', hl('+ 3'), ' = 7']),
  }),
  step('On enlève d’abord le nombre seul. Comme sur une balance, on le fait **des deux côtés**.', {
    scene: linesScene(['2x + 3 = 7']),
    after: linesScene(['2x + 3 = 7'], [hl('2x + 3 − 3 = 7 − 3')]),
    action: trouOf('On enlève le 3 [ ? ].', ['à gauche seulement', 'à droite seulement', 'des deux côtés'], 2, {
      0: 'Si on enlève 3 à gauche seulement, la gauche devient plus légère : la balance penche. Ce qu’on fait d’un côté, on le fait de l’autre.',
      1: 'Si on enlève 3 à droite seulement, la droite devient plus légère : la balance penche. Ce qu’on fait d’un côté, on le fait de l’autre.',
    }),
  }),
  step(`Rappel du cours « Soustraire ». Si le membre de droite est négatif : ${M}7 − 2 = ${M}7 + (${M}2) = ${M}9.`, {
    scene: linesScene([`3x + 2 = ${M}7`], [`3x + 2 − 2 = ${M}7 − 2`], ['3x = ', hl(`${M}9`)]),
  }),
  step(undefined, {
    scene: linesScene(['2x + 3 = 7'], ['2x + 3 − 3 = 7 − 3'], ['2x = 4']),
    rule: { n: 1, text: REGLE1 },
  }),
];

// 4 — Règle 2 : ensuite, on divise par le nombre devant x (reprise du cours « Diviser des deux côtés »)
const regle2: EtapeStep[] = [
  step('Il reste **2x = 4** : 2 paquets de x pèsent 4.', {
    scene: linesScene(['2x + 3 − 3 = 7 − 3'], ['2x = 4']),
  }),
  step('Pour trouver un seul x, on divise les deux membres par **le nombre devant x**.', {
    scene: linesScene(['2x = 4']),
    after: linesScene(['2x = 4'], [hl('2x ÷ 2 = 4 ÷ 2')]),
    action: trouOf('2x = 4 : on divise les deux membres par [ ? ].', ['4', '2', '3'], 1, {
      0: '4 est le nombre de droite. On divise par le nombre devant x : dans 2x, c’est 2.',
      2: '3 est le nombre qu’on a déjà enlevé à la première ligne. On divise par le nombre devant x : dans 2x, c’est 2.',
    }),
  }),
  step(undefined, {
    scene: linesScene(['2x + 3 = 7'], ['2x = 4'], ['2x ÷ 2 = 4 ÷ 2'], ['x = 2']),
    rule: { n: 2, text: REGLE2 },
  }),
];

// 6 — Règle 3 : vérifier en remplaçant (reprise du cours « Tester si un nombre est solution »), cas nouveau : résultat négatif
const verifier: EtapeStep[] = [
  step(`Pour 4x + 5 = ${M}7, on a trouvé x = ${M}3. Pour être sûr, on **remplace x** par ${M}3 dans l’équation de départ.`, {
    scene: linesScene([`4x + 5 = ${M}7`], [`x = ${M}3`]),
  }),
  step(`On calcule le membre de gauche, et on doit retrouver ${M}7.`, {
    scene: linesScene([`4x + 5 = ${M}7`]),
    after: linesScene([`4x + 5 = ${M}7`], [`4 × (${M}3) + 5 = ${M}12 + 5 = `, hl(`${M}7`)]),
    action: trouOf(`4 × (${M}3) + 5 = [ ? ].`, ['17', `${M}7`, `${M}17`], 1, {
      0: `17 oublie le signe de ${M}12. 4 × (${M}3) = ${M}12, puis ${M}12 + 5 : le plus grand sans son signe, 12, a le signe moins, donc ${M}7.`,
      2: `${M}17 viendrait de ${M}12 − 5. Ici on ajoute 5 : ${M}12 + 5 = ${M}7.`,
    }),
  }),
  step(undefined, {
    scene: linesScene([`gauche : 4 × (${M}3) + 5 = ${M}7`], [`droite : ${M}7`]),
    rule: { n: 3, text: REGLE3 },
  }),
];

// Comparer deux cas : le signe de b change l'opération (retirer 3, ou ajouter 3), donc le résultat
const compareQ = choix(
  eq4(2, 3, 4),
  'Dans quelle équation ajoute-t-on 3 des deux côtés ?',
  options3(
    ['Dans A, 2x + 3 = 11', 'Dans A, il y a « + 3 » : on retire 3.'],
    ['Dans B, 2x − 3 = 11', 'Oui : dans B, il y a « − 3 ». Pour le faire disparaître, on ajoute 3.'],
    ['Dans les deux', 'Non : le signe devant le 3 change l’opération. « + 3 » se retire, « − 3 » s’ajoute.'],
  ),
  1,
);

const exGuide = eq4(-3, 4, 5); // −3x + 4 = −11, x = 5

const parts: LessonPart[] = [
  texted(decouverte(guess), {
    title: 'Résoudre ax + b = c',
    intro: ['Dans 2x + 3 = 7, x est multiplié par 2, puis on ajoute 3.', 'Tu apprends à défaire ces deux étapes dans le bon ordre, **une ligne par opération**.'],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(R1, idee),
  lecon(
    small(eq4(5, 2, 3), '5x + 2 = 17', 'Dans 5x + 2 = 17, que fait-on en premier, des deux côtés ?', [
      ['On divise par 5', 'Si on divise par 5, il faut aussi diviser le + 2 : ça se complique. On enlève d’abord le nombre seul.'],
      ['On retire 2', 'Oui : on enlève d’abord le nombre seul, 2. À droite : 17 − 2 = 15.'],
      ['On retire 5', '5 est devant x : il multiplie x, il ne s’enlève pas. On enlève le nombre seul, 2, puis on divise par 5.'],
    ], 1),
  ),
  texted(
    decouverte(compareQ),
    {
      title: 'Comparer deux cas',
      intro: ['Regarde le signe devant le 3.'],
      mention: NOT_COUNTED_UNDERSTAND,
      compare: {
        a: { label: 'Équation A', latex: '2x + 3 = 11' },
        b: { label: 'Équation B', latex: '2x - 3 = 11' },
        note: '',
        inPlace: true,
        highlight: { a: toks('2x ', hl('+ 3'), ' = 11'), b: toks('2x ', hl('− 3'), ' = 11') },
        after: ['Dans A, on retire 3 des deux côtés.', 'Dans B, on ajoute 3 des deux côtés.'],
      },
    },
  ),
  etapes(R2, regle2),
  lecon(
    small(eq4(-2, 4, -3), `${M}2x + 4 = 10`, `Dans ${M}2x + 4 = 10, on trouve ${M}2x = 6. Que vaut x ?`, [
      ['x = 3', `3 a le bon chiffre, mais on divise par ${M}2 : les signes sont contraires, donc x est négatif.`],
      ['x = 6', `${M}2x = 6 : il reste à diviser les deux membres par ${M}2.`],
      [`x = ${M}3`, `6 ÷ (${M}2) : les signes sont contraires, donc x est négatif : ${M}3.`],
    ], 2),
  ),
  etapes(R3, verifier),
  texted(exemple({ ...resoudreQ(exGuide), guided: true } as Question), {
    title: 'On le fait ensemble',
    subtitle: `Résous ${M}3x + 4 = ${M}11. À chaque ligne, une aide te dit quoi faire.`,
  }),
  annonceFin(),
];

export const equationsResoudrePremierDegre: CourseDef = {
  id: ID,
  moduleId: EQ_MODULE_ID,
  order: 4,
  title: 'Résoudre ax + b = c',
  shortTitle: 'ax + b = c',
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
      "J'enlève le nombre seul des deux côtés.",
      'Je divise les deux membres par le nombre devant x, avec son signe.',
      'Je vérifie en remplaçant x dans l’équation de départ.',
    ],
    examples: [
      `3x ${M} 4 = 11 : 3x ${M} 4 + 4 = 11 + 4, puis 3x = 15, donc x = 5`,
      '2x + 3 = 7 : 2x + 3 − 3 = 7 − 3, puis 2x = 4, donc x = 2',
    ],
    mistake: {
      wrong: '2x + 3 = 7, donc 2x = 7 + 3 = 10',
      why: 'Pour **enlever 3**, on fait 7 − 3 à droite, pas 7 + 3 : on fait la même opération des deux côtés.',
    },
    tip: 'Une opération par ligne : d’abord le nombre seul, ensuite la division, puis la vérification.',
  },
};
