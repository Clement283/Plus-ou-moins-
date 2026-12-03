// Cours 9 du module Équations et inéquations (déroulé guidé) : le signe de ax + b, premier cours à tableau de signes.
// Découverte (signe de 2x − 6 en 0 et en 5), 3 règles (valeur qui annule, signe de a à droite, signe contraire à gauche),
// 2 petites questions, une comparaison utile (2x − 6 contre −2x + 6), le tableau de signes expliqué (valeur, facteur, 0), un exemple guidé (3x + 9, tableau complet)
// puis 5 exercices en question « tableau » (valeur, ligne, signes).
// Fiche : docs/modules/02-equations-inequations/inequations-signe-affine/fiche.md
// L'exercice garde la valeur qui annule −b/a dans `expr` et `answer` ; le facteur ax + b est dans `meta` ({ a, b }).
import { num, op } from '../../math/expr';
import { factorLatex, factorText, rootText } from '../../math/tableau';
import { rat, type Rational } from '../../math/rational';
import type { Rng } from '../../rng';
import { tableauQuestion } from '../../exercises/tableau';
import type { Outcome, Question } from '../../exercises/types';
import type { CourseDef, ErrorDef, EtapeStep, Exercise, LessonPart, Level, Scene } from '../types';
import {
  NOT_COUNTED_GUESS, NOT_COUNTED_UNDERSTAND, SIGN_CLASSES, annonceFin, chance, choix, decouverte, draw, etapes, exemple, explanation,
  hl, is, lecon, linesScene, options3, redraw, small, step, texted, toks, trouOf,
} from '../calculs/shared';

const ID = 'inequations-signe-affine';
const RULE = 'ax + b s’annule quand on résout ax + b = 0 ; à droite de cette valeur il a le signe de a, à gauche le signe contraire.';

// ——— Exercice : le facteur ax + b ; le niveau 1 a une racine entière, les autres une racine rationnelle possible ———
type Range = [number, number];
const SPEC: Record<Level, { a: Range; b: Range; x: Range }> = {
  1: { a: [1, 5], b: [1, 9], x: [1, 9] },
  2: { a: [2, 5], b: [1, 12], x: [1, 9] },
  3: { a: [2, 9], b: [1, 30], x: [1, 9] },
};
type Meta = { a: number; b: number };
const meta = (ex: Exercise): Meta => ex.meta as unknown as Meta;
const mk = (level: Level, a: number, b: number): Exercise => ({
  courseId: ID,
  level,
  expr: op('/', num(-b), num(a)),
  answer: rat(-b, a),
  meta: { a, b } as unknown as Record<string, unknown>,
});
const sign = (rng: Rng): number => (chance(rng, 0.5) ? -1 : 1);
function generate(level: Level, rng: Rng): Exercise {
  const s = SPEC[level];
  const a = sign(rng) * draw(rng, s.a);
  // niveau 1 : b = −a·x, la valeur est entière ; sinon b libre (non nul), la valeur peut être une fraction
  return level === 1 ? mk(level, a, -a * sign(rng) * draw(rng, s.x)) : mk(level, a, sign(rng) * draw(rng, s.b));
}
const isInt = (r: Rational): boolean => r.d === 1;
/** Un exercice à valeur entière (la saisie de la valeur ne prend que des entiers). */
const generateInt = (level: Level, rng: Rng): Exercise => redraw(() => generate(level, rng), (ex) => isInt(ex.answer));
const factorOf = (ex: Exercise) => ({ a: meta(ex).a, b: meta(ex).b });
const rootLatex = (r: Rational): string => (r.d === 1 ? `${r.n}` : `${r.n < 0 ? '-' : ''}\\frac{${Math.abs(r.n)}}{${r.d}}`);
const resolution = (ex: Exercise): string[] => [
  `${factorLatex(factorOf(ex))} = 0`,
  `${meta(ex).a}x = ${-meta(ex).b}`,
  `x = ${rootLatex(ex.answer)}`,
];

// ——— Erreurs reconnues : celles du tableau (math/tableau.ts) pour un facteur seul ; la valeur se détecte aussi sur un nombre ———
const RULE_1 = { n: 1, label: 'La valeur qui annule', partIndex: 1 };
const RULE_2 = { n: 2, label: 'Le signe à droite', partIndex: 2 };
type Rule = NonNullable<ErrorDef['rule']>;
const VALEUR = (ex: Exercise): string =>
  `La valeur est fausse. ${factorText(factorOf(ex))} s’annule quand ${factorText(factorOf(ex))} = 0 : résous cette équation, x = ${rootText(ex.answer)}.`;
const error = (id: string, family: ErrorDef['family'], rule: Rule, explainText: (ex: Exercise) => string, wrong?: (ex: Exercise) => number): ErrorDef => {
  const usable = (ex: Exercise): boolean => wrong !== undefined && isInt(ex.answer) && wrong(ex) !== ex.answer.n;
  return {
    id,
    family,
    rule,
    detect: (ex, given) => (wrong ? is(given, wrong(ex)) : false),
    explain: (ex) => explanation(explainText(ex), resolution(ex)),
    trap: (level, rng) => (wrong ? redraw(() => generateInt(level, rng), usable) : generate(level, rng)),
    wrongValues: (ex) => (wrong && usable(ex) ? [rat(wrong(ex))] : []),
  };
};
const errors: ErrorDef[] = [
  error('valeurs', 'calcul', RULE_1, VALEUR, (ex) => meta(ex).b),
  error('lignes-facteurs', 'ecriture', RULE_1, () => 'La ligne est mal recopiée. Écris le facteur de l’énoncé, tel quel.'),
  error('zero-oublie', 'ecriture', RULE_1, () => 'Il manque le 0. Sous la valeur qui annule le facteur, écris 0.'),
  error('zero-en-trop', 'ecriture', RULE_1, () => 'Ce 0 est en trop. On écrit 0 seulement sous la valeur qui annule le facteur.'),
  error('signe-facteur', 'signe', RULE_2, () => 'Les signes sont à l’envers. À droite de la valeur : le signe de a, le nombre devant x. À gauche : le signe contraire.'),
];

// ——— Questions faites à la main ———
const saisieQ = (ex: Exercise): Question => ({
  kind: 'saisie',
  ex,
  promptLatex: `${factorLatex(factorOf(ex))} = 0 \\quad\\text{donc}\\quad x = \\square`,
});
const tableauQ = (ex: Exercise): Question => tableauQuestion(ex, 'seul', [factorOf(ex)], { valeurs: true, lignes: true });
const customQuestion: CourseDef['customQuestion'] = (kind, ctx) => {
  const trap = errors.find((e) => e.id === ctx.trapErrorType);
  if (kind === 'tableau') return tableauQ(trap ? trap.trap(ctx.level, ctx.rng) : generate(ctx.level, ctx.rng));
  return saisieQ(trap ? trap.trap(ctx.level, ctx.rng) : generateInt(ctx.level, ctx.rng));
};

function feedbackText(q: Question, o: Outcome): string | null {
  if (o.correct || o.unfinished || o.errorFamily === 'ecriture' || q.kind !== 'saisie') return null;
  if (o.errorType === 'valeurs') return VALEUR(q.ex);
  return `Résous ${factorText(factorOf(q.ex))} = 0 : x = ${rootText(q.ex.answer)}.`;
}

// ——— Leçon ———
const REGLE1 = '**La valeur qui annule ax + b est la solution de l’équation ax + b = 0.**';
const REGLE2 = '**À droite de la valeur qui annule, ax + b a le signe de a, le nombre devant x.**';
const REGLE3 = '**À gauche de la valeur qui annule, ax + b a le signe contraire de celui de a.**';

const guess = choix(
  mk(1, 2, -6),
  'Pour x = 0, puis pour x = 5, quel est son signe ?',
  options3(
    ['Positif dans les deux cas', '2 × 0 − 6 = −6 : c’est négatif pour x = 0.'],
    ['Négatif dans les deux cas', '2 × 5 − 6 = 4 : c’est positif pour x = 5.'],
    ['Négatif pour x = 0, positif pour x = 5', '2 × 0 − 6 = −6 et 2 × 5 − 6 = 4. Le signe change quelque part entre 0 et 5.'],
  ),
  2,
  '2x - 6',
);

/** Une scène en lignes d'écriture, avec le tableau de signes du facteur ax + b (`upTo` : jusqu'où il est dessiné). */
const tabScene = (a: number, b: number, upTo: 'valeurs' | 'lignes' | 'signes', ...calcs: (string | ReturnType<typeof hl>)[][]): Scene => ({
  ...linesScene(...calcs),
  table: { op: 'seul', factors: [{ a, b }], upTo },
});

const valeur: EtapeStep[] = [
  step('Le signe de **2x − 6** change là où il vaut 0. Cette valeur de x est la solution de 2x − 6 = 0.', {
    scene: linesScene(['2x − 6 = 0']),
  }),
  step('On résout comme une équation : on ajoute 6 des deux côtés, puis on divise par 2. On trouve x = [ ? ].', {
    scene: linesScene(['2x − 6 = 0'], ['2x = 6']),
    after: tabScene(2, -6, 'valeurs', ['2x − 6 = 0'], ['2x = 6'], ['x = ', hl('3')]),
    action: trouOf('On résout comme une équation : on ajoute 6 des deux côtés, puis on divise par 2. On trouve x = [ ? ].', ['−3', '3', '6'], 1, {
      0: '2 × (−3) − 6 = −12, pas 0. On ajoute 6 des deux côtés : 2x = 6.',
      2: '2x = 6 : il reste à diviser par 2.',
    }),
  }),
  step(undefined, { scene: tabScene(-2, 8, 'valeurs', ['−2x + 8 = 0'], ['x = ', hl('4')]), rule: { n: 1, text: REGLE1 } }),
];

const droite: EtapeStep[] = [
  step('Résolvons 2x − 6 ≥ 0 : on trouve x ≥ 3. Ce sont les nombres à droite de 3.', {
    scene: tabScene(2, -6, 'valeurs', ['2x − 6 ≥ 0'], ['x ≥ 3']),
  }),
  step('Donc, à droite de 3, 2x − 6 est [ ? ].', {
    scene: tabScene(2, -6, 'valeurs', ['2x − 6 ≥ 0'], ['x ≥ 3']),
    after: tabScene(2, -6, 'signes', ['x > 3 donne 2x − 6 ', hl('> 0')]),
    action: trouOf('Donc, à droite de 3, 2x − 6 est [ ? ].', ['positif', 'négatif'], 0, {
      1: 'x ≥ 3 est la solution de 2x − 6 ≥ 0 : à droite de 3, 2x − 6 est positif.',
    }),
  }),
  step(undefined, { scene: tabScene(-2, 8, 'signes', ['−2x + 8 ≥ 0'], ['−2x ≥ −8'], ['x ≤ 4'], ['À droite de 4 : signe ', hl('−'), ', celui de a = −2']), rule: { n: 2, text: REGLE2 } }),
];

const gauche: EtapeStep[] = [
  step('Dans 2x − 6, essayons x = 0, à **gauche** de 3 : 2 × 0 − 6 = −6.', {
    scene: tabScene(2, -6, 'valeurs', ['x = 0 : 2 × 0 − 6 = ', hl('−6')]),
  }),
  step('Pour x = 0, on trouve −6 : son signe est [ ? ] à celui de a = 2.', {
    scene: tabScene(2, -6, 'valeurs', ['x = 0 : 2 × 0 − 6 = −6']),
    after: tabScene(2, -6, 'signes', ['x = 0 : 2 × 0 − 6 = −6'], ['a = 2 est +, et −6 est ', hl('−')]),
    action: trouOf('Pour x = 0, on trouve −6 : son signe est [ ? ] à celui de a = 2.', ['pareil', 'contraire'], 1, {
      0: 'a = 2 est positif, mais −6 est négatif : les signes sont contraires.',
    }),
  }),
  step(undefined, { scene: tabScene(2, 4, 'signes', ['2x + 4 vaut 0 pour x = −2'], ['x = −5 : 2 × (−5) + 4 = −6'], ['À gauche de −2 : signe ', hl('−'), ', contraire de a = 2']), rule: { n: 3, text: REGLE3 } }),
];

const tableau: EtapeStep[] = [
  step('Un **tableau de signes** a, en haut, la valeur qui annule : ici 3.', {
    scene: tabScene(2, -6, 'valeurs', ['2x − 6']),
  }),
  step('À gauche, une ligne par **facteur**. Ici, un seul : 2x − 6.', {
    scene: tabScene(2, -6, 'lignes', ['2x − 6']),
  }),
  step('Sous la valeur 3, on écrit [ ? ].', {
    scene: tabScene(2, -6, 'lignes', ['2x − 6']),
    after: tabScene(2, -6, 'signes', ['2x − 6 vaut ', hl('0'), ' pour x = 3']),
    action: trouOf('Sous la valeur 3, on écrit [ ? ].', ['+', '0', '−'], 1, {
      0: '2x − 6 n’est pas positif en 3 : il vaut 0.',
      2: '2x − 6 n’est pas négatif en 3 : il vaut 0.',
    }),
  }),
  step('Puis le signe de chaque côté de 3 : négatif à gauche, positif à droite.', {
    scene: tabScene(2, -6, 'signes', ['2x − 6']),
  }),
];

const exGuide = mk(1, 3, 9); // 3x + 9, valeur −3

const parts: LessonPart[] = [
  texted(decouverte(guess), {
    title: 'Un signe qui change',
    intro: ['2x − 6 peut être positif ou négatif, selon x.', 'On cherche où son signe change.'],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(RULE_1.label, valeur),
  etapes(RULE_2.label, droite),
  lecon(
    small(mk(1, -3, 6), '-3x + 6', '−3x + 6 s’annule en 2. Pour x = 5, à droite de 2, quel est son signe ?', [
      ['Nul', 'Il n’est nul qu’en x = 2, pas en x = 5.'],
      ['Négatif', 'À droite, c’est le signe de a = −3. Et −3 × 5 + 6 = −9.'],
      ['Positif', 'Ce serait vrai si a était positif. Ici a = −3 est négatif.'],
    ], 1),
  ),
  etapes('Le signe à gauche', gauche),
  lecon(
    small(mk(1, 4, 8), '4x + 8', '4x + 8 s’annule en −2. Pour x = −5, à gauche de −2, quel est son signe ?', [
      ['Positif', 'Positif est le signe de a, mais à gauche c’est le signe contraire.'],
      ['Nul', 'Il n’est nul qu’en x = −2, pas en x = −5.'],
      ['Négatif', 'À gauche, c’est le signe contraire de a = 4. Et 4 × (−5) + 8 = −12.'],
    ], 2),
  ),
  texted(
    decouverte(
      choix(
        mk(1, 2, -6),
        'Laquelle des deux est positive à droite de 3 ?',
        options3(
          ['A, 2x − 6', 'Dans A, a = 2 est positif, donc positif à droite de 3.'],
          ['B, −2x + 6', 'Dans B, a = −2 est négatif : à droite de 3, c’est négatif.'],
          ['Les deux', 'Le signe devant le 2 change tout : il inverse les deux côtés.'],
        ),
        0,
      ),
    ),
    {
      title: 'Comparer deux cas',
      intro: ['Les deux valent 0 en 3. Regarde le signe de a.'],
      mention: NOT_COUNTED_UNDERSTAND,
      compare: {
        a: { label: 'Cas A', latex: '2x - 6' },
        b: { label: 'Cas B', latex: '-2x + 6' },
        note: '',
        inPlace: true,
        highlight: { a: toks(hl('2'), 'x − 6'), b: toks(hl('−2'), 'x + 6') },
        after: ['Dans A : négatif à gauche de 3, positif à droite.', 'Dans B : positif à gauche de 3, négatif à droite.'],
      },
    },
  ),
  etapes('Le tableau de signes', tableau),
  texted(exemple({ ...tableauQuestion(exGuide, 'seul', [factorOf(exGuide)], { valeurs: true, lignes: true }), guided: true as const }), {
    title: 'On le fait ensemble',
    subtitle: 'À chaque étape, une aide te dit quoi faire. Rappel : x veut dire 1x, et −x veut dire −1x.',
  }),
  annonceFin(),
];

export const inequationsSigneAffine: CourseDef = {
  id: ID,
  moduleId: 'essais',
  order: 9,
  title: 'Le signe de ax + b',
  shortTitle: 'Signe de ax + b',
  rule: RULE,
  parts,
  // pas de série de pratique : la pastille s'arrête avant l'exemple guidé
  lessonLength: parts.findIndex((p) => p.type === 'question' && p.activity === 'exemple'),
  unePhrase: true,
  // « tableau » : l'élève construit la valeur, la ligne et les signes (5 fois, tableau complet)
  endExercises: { count: 5, kind: 'saisie', mix: ['tableau', 'tableau', 'tableau', 'tableau', 'tableau'] },
  formats: ['saisie', 'tableau', 'tableau'],
  generate,
  errors,
  generalExplanation: (ex) => explanation(RULE, resolution(ex)),
  resolution,
  classes: SIGN_CLASSES,
  expectInteger: false,
  customQuestion,
  feedbackText,
  memo: {
    rule: RULE,
    ruleBullets: [
      'La valeur qui annule ax + b : je résous ax + b = 0.',
      'À droite de cette valeur, ax + b a le signe de a.',
      'À gauche, il a le signe contraire.',
    ],
    examples: ['2x − 6 : s’annule en 3 ; signes − 0 +', '−x + 4 : s’annule en 4 ; signes + 0 −'],
    mistake: { wrong: '2x − 6 s’annule en −3', why: 'On résout 2x − 6 = 0 : on **ajoute** 6, 2x = 6, donc x = 3.' },
    tip: 'Essaie un nombre de chaque côté de la valeur : le signe du résultat te le confirme.',
  },
};
