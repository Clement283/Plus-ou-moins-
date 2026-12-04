// Cours 10 du module Équations et inéquations (déroulé guidé) : tableau de signes d'un produit, puis lecture de S.
// Découverte (signe de (x − 2)(x + 1) en 0), 3 règles (valeurs et lignes, règle des signes par colonne, lecture de S),
// 2 petites questions, une comparaison utile (≥ 0 contre ≤ 0), un exemple guidé (tableau complet de (3x + 6)(x − 4))
// puis 5 exercices : tableau complet, S, tableau avec les lignes données, S, S.
// Fiche : docs/modules/02-equations-inequations/inequations-tableau-signes-produit/fiche.md
// L'exercice garde la plus petite valeur qui annule le produit dans `expr` et `answer` ; les facteurs sont dans `meta` ({ f1, f2 }).
import { num, op } from '../../math/expr';
import type { Interval } from '../../math/intervalle';
import { type Factor, factorLatex, factorRoot, factorText, rootText, wholeLatex } from '../../math/tableau';
import { eqRat, type Rational, rat } from '../../math/rational';
import type { Rng } from '../../rng';
import { intervalleFromTable, type Strict } from '../../exercises/intervalle';
import { tableauQuestion } from '../../exercises/tableau';
import type { Outcome, Question } from '../../exercises/types';
import type { CourseDef, ErrorDef, EtapeStep, Exercise, LessonPart, Level, Scene, SceneTable } from '../types';
import {
  NOT_COUNTED_GUESS, NOT_COUNTED_UNDERSTAND, SIGN_CLASSES, annonceFin, chance, choix, decouverte, draw, etapes, exemple, explanation,
  hl, is, lecon, linesScene, options3, redraw, small, step, texted, toks, trouOf,
} from '../calculs/shared';

const ID = 'inequations-tableau-signes-produit';
const RULE = 'Une ligne par facteur, puis la règle des signes colonne par colonne (un facteur nul rend le produit nul), puis on lit S.';

// ——— Exercice : (a1 x + b1)(a2 x + b2), deux valeurs distinctes ———
type Range = [number, number];
type Meta = { f1: Factor; f2: Factor };
const meta = (ex: Exercise): Meta => ex.meta as unknown as Meta;
const factorsOf = (ex: Exercise): Factor[] => [meta(ex).f1, meta(ex).f2];
const smallest = (f: Factor[]): Factor => (factorRoot(f[0]!).n * factorRoot(f[1]!).d <= factorRoot(f[1]!).n * factorRoot(f[0]!).d ? f[0]! : f[1]!);
const mk = (level: Level, f1: Factor, f2: Factor): Exercise => {
  const s = smallest([f1, f2]);
  return {
    courseId: ID,
    level,
    expr: op('/', num(-s.b), num(s.a)),
    answer: factorRoot(s),
    meta: { f1, f2 } as unknown as Record<string, unknown>,
  };
};
const sgn = (rng: Rng): number => (chance(rng, 0.5) ? -1 : 1);
const aOf = (level: Level, rng: Rng): number =>
  level === 1 ? (chance(rng, 0.75) ? 1 : 2) * sgn(rng) : level === 2 ? draw(rng, [1, 4]) * sgn(rng) : draw(rng, [2, 5]) * sgn(rng);
const ROOT: Record<Level, Range> = { 1: [1, 6], 2: [1, 9], 3: [1, 9] };
function generate(level: Level, rng: Rng): Exercise {
  return redraw(
    () => {
      const mkF = (): Factor => {
        const a = aOf(level, rng);
        return level < 3 ? { a, b: -a * sgn(rng) * draw(rng, ROOT[level]) } : { a, b: sgn(rng) * draw(rng, [1, 12]) };
      };
      return mk(level, mkF(), mkF());
    },
    (ex) => !eqRat(factorRoot(meta(ex).f1), factorRoot(meta(ex).f2)),
  );
}
const isInt = (r: Rational): boolean => r.d === 1;
const generateInt = (level: Level, rng: Rng): Exercise => redraw(() => generate(level, rng), (ex) => isInt(factorRoot(meta(ex).f1)) && isInt(factorRoot(meta(ex).f2)));
const smallestFactor = (ex: Exercise): Factor => smallest(factorsOf(ex));
const rootLatex = (r: Rational): string => (r.d === 1 ? `${r.n}` : `${r.n < 0 ? '-' : ''}\\frac{${Math.abs(r.n)}}{${r.d}}`);
const resolution = (ex: Exercise): string[] => {
  const [f, g] = factorsOf(ex) as [Factor, Factor];
  return [
    `${wholeLatex('produit', [f, g])} = 0`,
    `${factorLatex(f)} = 0 \\quad\\text{ou}\\quad ${factorLatex(g)} = 0`,
    `x = ${rootLatex(factorRoot(f))} \\quad\\text{ou}\\quad x = ${rootLatex(factorRoot(g))}`,
  ];
};

// ——— Erreurs reconnues : celles du tableau et de l'intervalle ; la valeur se détecte aussi sur un nombre (saisie) ———
const RULE_1 = { n: 1, label: 'Valeurs et lignes', partIndex: 1 };
const RULE_2 = { n: 2, label: 'Les signes par colonne', partIndex: 2 };
const RULE_3 = { n: 3, label: 'Lire S', partIndex: 4 };
type Rule = NonNullable<ErrorDef['rule']>;
const VALEUR = (ex: Exercise): string =>
  `Attention au signe : on résout ${factorText(smallestFactor(ex))} = 0, et on trouve x = ${rootText(ex.answer)}.`;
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
  error('valeurs', 'calcul', RULE_1, VALEUR, (ex) => smallestFactor(ex).b),
  error('valeurs-ordre', 'calcul', RULE_1, () => 'Les valeurs sont dans le désordre : range-les de la plus petite à la plus grande.'),
  error('lignes-facteurs', 'autre', RULE_1, () => 'Une ligne est fausse : recopie chaque facteur comme dans l’énoncé.'),
  error('ligne-totale', 'autre', RULE_1, () => 'La dernière ligne est fausse : écris le produit en entier, chaque facteur entre parenthèses.'),
  error('signe-facteur', 'signe', RULE_2, () => 'Un signe est à l’envers : à droite de la valeur, c’est le signe du nombre devant x.'),
  error('regle-signes', 'signe', RULE_2, () => 'Une colonne du produit est fausse : signes pareils, +. Signes différents, −.'),
  error('zero-oublie', 'ecriture', RULE_2, () => 'Il manque un 0 : sous la valeur d’un facteur, le produit vaut 0.'),
  error('zero-en-trop', 'ecriture', RULE_2, () => 'Un 0 est en trop : on le met seulement sous la valeur d’un facteur.'),
  error('reunion', 'ecriture', RULE_3, () => 'Écris un intervalle pour chaque groupe de colonnes gardées, reliés par ∪.'),
  error('crochet', 'ecriture', RULE_3, () => 'Un crochet est faux : fermé avec ≤ ou ≥, ouvert avec < ou >.'),
  error('crochet-infini', 'ecriture', RULE_3, () => 'On n’atteint jamais l’infini : contre ∞, le crochet est toujours ouvert.'),
  error('cote', 'ecriture', RULE_3, () => 'Ce ne sont pas les bonnes colonnes : garde celles où le signe convient.'),
  error('ordre', 'calcul', RULE_3, () => 'Les bornes sont à l’envers : la plus petite à gauche, la plus grande à droite.'),
  error('borne', 'calcul', RULE_3, () => 'Une borne est fausse : prends les valeurs de la 1re ligne du tableau.'),
  error('signe-borne', 'signe', RULE_3, () => 'La borne est la valeur du tableau, avec son signe.'),
];

// ——— Questions faites à la main ———
const RELS: Strict[] = ['<', '<=', '>', '>='];
const saisieQ = (ex: Exercise): Question => ({
  kind: 'saisie',
  ex,
  promptLatex: `${wholeLatex('produit', factorsOf(ex))} = 0 \\quad\\text{la plus petite valeur :}\\quad x = \\square`,
});
const tableauOf = (ex: Exercise, ask?: { valeurs: boolean; lignes: boolean }) => tableauQuestion(ex, 'produit', factorsOf(ex), ask);
/** Rang 2 des exercices de fin : les lignes sont données (valeurs et signes à écrire) ; partout ailleurs, le tableau complet. */
const askOf = (index: number | undefined): { valeurs: boolean; lignes: boolean } => ({ valeurs: true, lignes: index !== 2 });

const customQuestion: CourseDef['customQuestion'] = (kind, ctx) => {
  const trap = errors.find((e) => e.id === ctx.trapErrorType);
  if (kind === 'tableau') return tableauOf(trap ? trap.trap(ctx.level, ctx.rng) : generate(ctx.level, ctx.rng), askOf(ctx.index));
  if (kind === 'intervalle') {
    const ex = trap ? trap.trap(ctx.level, ctx.rng) : generate(ctx.level, ctx.rng);
    return intervalleFromTable(ex, tableauOf(ex), RELS[draw(ctx.rng, [0, 3])] as Strict);
  }
  return saisieQ(trap ? trap.trap(ctx.level, ctx.rng) : generateInt(ctx.level, ctx.rng));
};

function feedbackText(q: Question, o: Outcome): string | null {
  if (o.correct || o.unfinished || o.errorFamily === 'ecriture' || q.kind !== 'saisie') return null;
  if (o.errorType === 'valeurs') return VALEUR(q.ex);
  return `La plus petite valeur vient de ${factorText(smallestFactor(q.ex))} : ${factorText(smallestFactor(q.ex))} = 0 donne x = ${rootText(q.ex.answer)}.`;
}

// ——— Leçon ———
const REGLE1 = '**Je cherche quand chaque facteur vaut 0. Je range ces valeurs, puis je fais une ligne par facteur.**';
const REGLE2 = '**Dans une colonne : signes pareils, produit +. Signes différents, produit −. Un facteur nul, produit 0.**';
const REGLE3 = '**Je garde les colonnes qui conviennent, avec les 0 si ≥ ou ≤. J’écris un intervalle par morceau, reliés par ∪.**';

const guess = choix(
  mk(1, { a: 1, b: -3 }, { a: 1, b: 2 }),
  'Pour x = 0, quel est le signe de (x − 3)(x + 2) ?',
  options3(
    ['Positif', '(0 − 3) × (0 + 2) = (−3) × 2 = −6 : c’est négatif.'],
    ['Nul', 'Le produit est nul seulement si un facteur vaut 0. Pour x = 0, ni 0 − 3 ni 0 + 2 ne vaut 0.'],
    ['Négatif', 'Oui : (0 − 3) × (0 + 2) = (−3) × 2 = −6. Un facteur négatif et un facteur positif donnent un produit négatif.'],
  ),
  2,
  '(x - 3)(x + 2)',
);

/** Une scène en lignes d'écriture, avec le tableau de signes (`upTo`, `rows` : jusqu'où il est dessiné ; `ghost` : colonnes qui conviennent) et S en intervalles. */
type Calc = (string | ReturnType<typeof hl>)[];
const F = (a: number, b: number): Factor => ({ a, b });
const tab = (
  table: Omit<SceneTable, 'op' | 'factors'> & { factors: Factor[] },
  calcs: Calc[],
  intervals?: Interval[],
): Scene => ({
  ...linesScene(...calcs),
  table: { op: 'produit', ...table },
  ...(intervals ? { interval: { intervals } } : {}),
});
const piece = (lo: number | null, hi: number | null, loClosed: boolean, hiClosed: boolean): Interval => ({
  lo: lo === null ? null : rat(lo),
  hi: hi === null ? null : rat(hi),
  loClosed,
  hiClosed,
});

const lignes: EtapeStep[] = [
  step('x − 3 vaut 0 quand x = 3. x + 2 vaut 0 quand x = −2.', {
    scene: linesScene(['(x − 3)(x + 2)'], ['x − 3 = 0 : x = 3'], ['x + 2 = 0 : x = −2']),
  }),
  step('On range les valeurs de la plus petite à la plus grande : −2 se place [ ? ] 3.', {
    scene: linesScene(['x − 3 = 0 : x = 3'], ['x + 2 = 0 : x = −2']),
    after: tab({ factors: [F(1, -3), F(1, 2)], upTo: 'valeurs' }, [['Valeurs : ', hl('−2'), ' ; 3']]),
    action: trouOf('On range les valeurs de la plus petite à la plus grande : −2 se place [ ? ] 3.', ['avant', 'après'], 0, {
      1: '−2 est plus petit que 3 : il se place à gauche, donc avant.',
    }),
  }),
  step(undefined, {
    scene: tab({ factors: [F(2, 8), F(1, -1)], upTo: 'lignes' }, [['(2x + 8)(x − 1)'], ['Valeurs : −4 ; 1'], ['Rappel : −5 est plus petit que −4.']]),
    rule: { n: 1, text: REGLE1 },
  }),
];

const signes: EtapeStep[] = [
  step('Chaque ligne se remplit comme avec un seul facteur : le signe change à sa valeur.', {
    scene: tab({ factors: [F(1, 2), F(1, -3)], upTo: 'signes', rows: 2 }, [['(x + 2)(x − 3)']]),
  }),
  step('Entre −2 et 3, x + 2 est positif et x − 3 est négatif. Leur produit est [ ? ].', {
    scene: tab({ factors: [F(1, 2), F(1, -3)], upTo: 'signes', rows: 2 }, [['(x + 2)(x − 3)']]),
    after: tab({ factors: [F(1, 2), F(1, -3)], upTo: 'signes' }, [['Entre −2 et 3, le produit est négatif : ', hl('−')]]),
    action: trouOf('Entre −2 et 3, x + 2 est positif et x − 3 est négatif. Leur produit est [ ? ].', ['négatif', 'positif', 'nul'], 0, {
      1: 'Un nombre positif fois un nombre négatif donne un résultat négatif.',
      2: 'Le produit est nul seulement si un facteur vaut 0. Ce n’est pas le cas entre −2 et 3.',
    }),
  }),
  step(undefined, {
    scene: tab({ factors: [F(-1, 4), F(1, 2)], upTo: 'signes' }, [['(−x + 4)(x + 2)']]),
    rule: { n: 2, text: REGLE2 },
  }),
];

const lecture: EtapeStep[] = [
  step('Résoudre ≥ 0, c’est garder les colonnes + et 0 : le produit est positif ou nul.', {
    scene: tab({ factors: [F(1, 2), F(1, -3)], upTo: 'signes', ghost: '>=' }, [['(x + 2)(x − 3) ≥ 0 : on garde ', hl('+ et 0')]]),
  }),
  step('Avec ≥, on garde les 0 : les crochets de −2 et de 3 sont [ ? ].', {
    scene: tab({ factors: [F(1, 2), F(1, -3)], upTo: 'signes', ghost: '>=' }, [['(x + 2)(x − 3) ≥ 0']]),
    after: tab({ factors: [F(1, 2), F(1, -3)], upTo: 'signes', ghost: '>=' }, [[']−∞ , ', hl('−2'), '] ∪ [', hl('3'), ' , +∞[']], [piece(null, -2, false, true), piece(3, null, true, false)]),
    action: trouOf('Avec ≥, on garde les 0 : les crochets de −2 et de 3 sont [ ? ].', ['ouverts', 'fermés'], 1, {
      0: 'Avec ≥, le 0 est gardé : la borne est comprise, donc le crochet est fermé.',
    }),
  }),
  step('S a deux morceaux, un par groupe de colonnes. Le signe ∪ les relie.', {
    scene: tab({ factors: [F(1, 2), F(1, -3)], upTo: 'signes', ghost: '>=' }, [[']−∞ , −2] ', hl('∪'), ' [3 , +∞[']], [piece(null, -2, false, true), piece(3, null, true, false)]),
  }),
  step(undefined, {
    scene: tab({ factors: [F(-1, 4), F(1, 2)], upTo: 'signes', ghost: '<' }, [['(−x + 4)(x + 2) < 0 : on garde ', hl('−')], [']−∞ , −2[ ∪ ]4 , +∞[']], [piece(null, -2, false, false), piece(4, null, false, false)]),
    rule: { n: 3, text: REGLE3 },
  }),
];

const exGuide = mk(1, { a: -2, b: 8 }, { a: 1, b: 3 }); // (−2x + 8)(x + 3), valeurs −3 et 4

const parts: LessonPart[] = [
  texted(decouverte(guess), {
    title: 'Le signe d’un produit',
    intro: ['Dans (x − 3)(x + 2), les facteurs sont x − 3 et x + 2.', 'Le produit change de signe quand un facteur change de signe.'],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(RULE_1.label, lignes),
  etapes(RULE_2.label, signes),
  lecon(
    small(mk(1, { a: -1, b: 5 }, { a: 1, b: 1 }), '(-x + 5)(x + 1)', 'Pour x = 7, −x + 5 vaut −2 et x + 1 vaut 8. Quel est le signe du produit ?', [
      ['positif', 'Un facteur est négatif et l’autre positif : le produit est négatif.'],
      ['nul', 'Le produit est nul seulement en x = 5 ou x = −1, pas en x = 7.'],
      ['négatif', 'Oui : (−2) × 8 = −16, c’est négatif.'],
    ], 2),
  ),
  etapes(RULE_3.label, lecture),
  lecon(
    small(mk(1, { a: 1, b: -1 }, { a: 1, b: 6 }), '(x - 1)(x + 6) > 0', 'Le produit est +, puis −, puis + (0 en −6 et en 1). Quel est S ?', [
      [']−∞ , −6[ ∪ ]1 , +∞[', 'Oui : on garde les deux colonnes +, sans les 0, donc deux morceaux aux crochets ouverts.'],
      [']−6 , 1[', 'Ce sont les colonnes −. Avec > 0, on garde les colonnes +.'],
      [']−∞ , −6] ∪ [1 , +∞[', 'Avec > 0, les 0 ne sont pas gardés : les crochets sont ouverts.'],
    ], 0),
  ),
  texted(
    decouverte(
      choix(
        mk(1, { a: 1, b: -2 }, { a: 1, b: 3 }),
        'Dans laquelle des deux inéquations S a-t-il deux morceaux ?',
        options3(
          ['Dans les deux', 'Le symbole décide des colonnes gardées : + ou −.'],
          ['Dans B, ≤ 0', 'Dans B, on garde la colonne − du milieu : un seul morceau.'],
          ['Dans A, ≥ 0', 'Oui : les colonnes + sont aux deux bouts, séparées par la colonne −.'],
        ),
        2,
      ),
    ),
    {
      title: 'Comparer deux cas',
      intro: ['Même tableau : + 0 − 0 +. Regarde le symbole.'],
      mention: NOT_COUNTED_UNDERSTAND,
      compare: {
        a: { label: 'Inéquation A', latex: '(x - 2)(x + 3) \\geqslant 0' },
        b: { label: 'Inéquation B', latex: '(x - 2)(x + 3) \\leqslant 0' },
        note: '',
        inPlace: true,
        highlight: { a: toks('(x − 2)(x + 3) ', hl('≥'), ' 0'), b: toks('(x − 2)(x + 3) ', hl('≤'), ' 0') },
        after: ['Dans A, on garde + et 0 : ]−∞ , −3] ∪ [2 , +∞[.', 'Dans B, on garde − et 0 : [−3 , 2].'],
      },
    },
  ),
  texted(exemple({ ...tableauOf(exGuide), guided: true as const }), {
    title: 'On le fait ensemble',
    subtitle: 'Construis le tableau de signes de (−2x + 8)(x + 3). À chaque étape, une aide te dit quoi faire.',
  }),
  annonceFin(),
];

export const inequationsTableauSignesProduit: CourseDef = {
  id: ID,
  moduleId: 'essais',
  order: 10,
  title: 'Tableau de signes d’un produit',
  shortTitle: 'Tableau d’un produit',
  rule: RULE,
  parts,
  // pas de série de pratique : la pastille s'arrête avant l'exemple guidé
  lessonLength: parts.findIndex((p) => p.type === 'question' && p.activity === 'exemple'),
  unePhrase: true,
  // tableau complet, puis lecture de S (un ou deux intervalles), en alternance
  endExercises: { count: 5, kind: 'saisie', mix: ['tableau', 'intervalle', 'tableau', 'intervalle', 'intervalle'] },
  formats: ['saisie', 'tableau', 'intervalle'],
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
      'Une ligne par facteur ; les valeurs de la plus petite à la plus grande.',
      'Dans chaque colonne : pareils +, différents −, un facteur nul donne 0.',
      'Je garde les colonnes qui conviennent et j’écris un intervalle par morceau, reliés par ∪.',
    ],
    examples: ['(x − 2)(x + 1) : + 0 − 0 +', '(x − 2)(x + 1) ≥ 0 ; ]−∞ , −1] ∪ [2 , +∞['],
    mistake: { wrong: '(x − 2)(x + 1) ≥ 0 écrit [2 , +∞[', why: 'On a oublié le morceau de gauche : le produit est aussi + avant −1. S = ]−∞ , −1] ∪ [2 , +∞[.' },
    tip: 'Essaie x = 0 dans le produit : son signe te dit quelle colonne du milieu est + ou −.',
  },
};
