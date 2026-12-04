// Cours 6 du module Équations et inéquations — « Équation produit nul » (déroulé guidé, 2026-11-26).
// La leçon utilise les écrans existants (phrases à trous, petites questions, comparaison). Les exercices de fin saisissent les DEUX
// solutions (question « solutions » : S = { ▢ ; ▢ }, exemple guidé compris) ou résolvent UN facteur (« À toi de résoudre » sur px + q = 0).
// La saisie d'une seule solution (« la plus petite » ou « la plus grande ») reste un format de révision.
// Fiche : docs/modules/02-equations-inequations/equations-produit-nul/fiche.md
// L'exercice garde la racine demandée, −q ÷ p, dans `expr` ; les deux facteurs (p, q, r, s) et la demande (ask) sont dans `meta`.
import { num, op } from '../../math/expr';
import { cst, equation, memberLatex, xt, type Equation } from '../../math/equation';
import { rat } from '../../math/rational';
import { solutionsQuestion } from '../../exercises/solutions';
import type { Rng } from '../../rng';
import type { Outcome, Question } from '../../exercises/types';
import type { CourseDef, ErrorDef, EtapeStep, Exercise, LessonPart, Level } from '../types';
import {
  NOT_COUNTED_GUESS, NOT_COUNTED_UNDERSTAND, SIGN_CLASSES, annonceFin, buildErrors, choix, decouverte, draw, etapes, exemple, explanation,
  hl, is, lecon, linesScene, makeExercise, options3, redraw, small, step, texted, toks, trouOf, txt, type ErrorSpec,
} from '../calculs/shared';

const ID = 'equations-produit-nul';
const RULE = 'Si un produit vaut 0, l’un de ses facteurs vaut 0 : je résous chaque facteur égal à 0, et j’obtiens deux solutions.';

// ——— Exercice : (px + q)(rx + s) = 0, deux solutions entières distinctes ———
interface Params { p: number; q: number; r: number; s: number; ask: 'min' | 'max' }
const m = (ex: Exercise): Params => ex.meta as unknown as Params;
const roots = ({ p, q, r, s }: Params): [number, number] => [-q / p, -s / r];
const asked = (pr: Params): number => (pr.ask === 'min' ? Math.min(...roots(pr)) : Math.max(...roots(pr)));
/** Le facteur dont la racine est celle qu'on demande. */
const factorOf = (pr: Params): { a: number; b: number } => (roots(pr)[0] === asked(pr) ? { a: pr.p, b: pr.q } : { a: pr.r, b: pr.s });
const mk = (level: Level, p: number, q: number, r: number, s: number, ask: 'min' | 'max'): Exercise => {
  const pr = { p, q, r, s, ask };
  const f = factorOf(pr);
  return { ...makeExercise(ID, level, op('/', num(-f.b), num(f.a))), meta: pr as unknown as Record<string, unknown> };
};
const sgn = (rng: Rng, n: number): number => (rng() < 0.5 ? -n : n);
function generate(level: Level, rng: Rng): Exercise {
  return redraw(
    () => {
      const ask = rng() < 0.5 ? 'min' : 'max';
      let x1: number, x2: number, p: number, r: number;
      if (level === 1) {
        p = rng() < 0.5 ? 1 : 2; r = 1; // un coefficient 2 de temps en temps (sinon « oublier de diviser » n'existe pas au niveau 1)
        x1 = sgn(rng, draw(rng, [1, 9])); x2 = sgn(rng, draw(rng, [1, 9]));
      } else if (level === 2) {
        p = draw(rng, [2, 4]); r = 1;
        x1 = sgn(rng, draw(rng, [1, 6])); x2 = sgn(rng, draw(rng, [1, 9]));
      } else {
        p = draw(rng, [2, 5]); r = draw(rng, [2, 5]);
        x1 = sgn(rng, draw(rng, [1, 9])); x2 = sgn(rng, draw(rng, [1, 9]));
      }
      const swap = rng() < 0.5;
      return swap ? mk(level, r, -r * x2, p, -p * x1, ask) : mk(level, p, -p * x1, r, -r * x2, ask);
    },
    (ex) => roots(m(ex))[0] !== roots(m(ex))[1],
  );
}
const factorTex = (a: number, b: number): string => memberLatex([xt(a), cst(b)]);
const factorText = (a: number, b: number): string => factorTex(a, b).replace(/-/g, '−');
const productTex = (pr: Params): string => `(${factorTex(pr.p, pr.q)})(${factorTex(pr.r, pr.s)}) = 0`;
const productText = (pr: Params): string => `(${factorText(pr.p, pr.q)})(${factorText(pr.r, pr.s)}) = 0`;
const rootsTex = (pr: Params): string => `x = ${roots(pr)[0]} \\quad\\text{ou}\\quad x = ${roots(pr)[1]}`;
const resolution = (ex: Exercise): string[] => {
  const pr = m(ex);
  return [productTex(pr), `${factorTex(pr.p, pr.q)} = 0 \\quad\\text{ou}\\quad ${factorTex(pr.r, pr.s)} = 0`, rootsTex(pr)];
};
const askWord = (pr: Params): string => (pr.ask === 'min' ? 'petite' : 'grande');
const otherRoot = (pr: Params): number => roots(pr).find((x) => x !== asked(pr)) as number;

// ——— Erreurs reconnues ———
const NO = 1e9;
const RULE_1 = { n: 1, label: 'Un produit est nul', partIndex: 1 };
const RULE_2 = { n: 2, label: 'Un facteur égal à zéro', partIndex: 3 };
const RULE_3 = { n: 3, label: 'Deux solutions', partIndex: 5 };
const RULES: Record<string, NonNullable<ErrorDef['rule']>> = { 'signe-oublie': RULE_2, 'diviser-oublie': RULE_2, 'autre-solution': RULE_3 };
const redrawWhere = (ok: (ex: Exercise) => boolean) => (level: Level, rng: Rng): Exercise => redraw(() => generate(level, rng), ok);
const fac = (ex: Exercise) => factorOf(m(ex));

const specs: ErrorSpec[] = [
  {
    id: 'diviser-oublie',
    family: 'calcul',
    detect: (ex, given) => fac(ex).a !== 1 && is(given, -fac(ex).b),
    text: (ex) => {
      const { a, b } = fac(ex);
      return `Tu as oublié de diviser par ${a}. Dans ${factorText(a, b)} = 0, on arrive à ${a}x = ${txt(-b)}, donc x = ${txt(-b)} ÷ ${a} = ${txt(ex.answer.n)}.`;
    },
    draw: redrawWhere((ex) => fac(ex).a !== 1),
    sample: (ex) => (fac(ex).a !== 1 ? -fac(ex).b : NO),
  },
  {
    id: 'signe-oublie',
    family: 'signe',
    detect: (ex, given) => ex.answer.n !== 0 && is(given, -ex.answer.n),
    text: (ex) => {
      const { a, b } = fac(ex);
      return `Le signe est faux. Dans ${factorText(a, b)} = 0, on ${b > 0 ? 'retire' : 'ajoute'} ${Math.abs(b)} des deux côtés${a !== 1 ? `, puis on divise par ${a}` : ''} : x = ${txt(ex.answer.n)}.`;
    },
    draw: redrawWhere(() => true),
    sample: (ex) => -ex.answer.n,
  },
  {
    id: 'autre-solution',
    family: 'calcul',
    detect: (ex, given) => is(given, otherRoot(m(ex))),
    text: (ex) => {
      const pr = m(ex);
      const [x1, x2] = roots(pr);
      return `C’est l’autre solution. ${factorText(pr.p, pr.q)} = 0 donne x = ${txt(x1)}, et ${factorText(pr.r, pr.s)} = 0 donne x = ${txt(x2)} : on te demande la plus ${askWord(pr)}.`;
    },
    draw: redrawWhere(() => true),
    sample: (ex) => otherRoot(m(ex)),
  },
];
const numericErrors: ErrorDef[] = buildErrors(specs, resolution).map((x): ErrorDef => ({ ...x, rule: RULES[x.id] as NonNullable<ErrorDef['rule']> }));
/** Erreurs de la question « solutions » (ids de exercises/solutions.ts) : pas de valeur piège sur un nombre, la question les reconnaît elle-même. */
const solutionsError = (id: string, family: ErrorDef['family'], rule: NonNullable<ErrorDef['rule']>, text: (ex: Exercise) => string): ErrorDef => ({
  id,
  family,
  rule,
  detect: () => false,
  explain: (ex) => explanation(text(ex), resolution(ex)),
  trap: (level, rng) => generate(level, rng),
  wrongValues: () => [],
});
const errors: ErrorDef[] = [
  ...numericErrors,
  solutionsError('signe', 'signe', RULE_2, () => 'Une de tes valeurs a le mauvais signe. Pour x + 2 = 0, on retire 2 des deux côtés : x = −2.'),
  solutionsError('valeur', 'calcul', RULE_2, () => 'Une de tes valeurs ne rend aucun facteur nul. Mets chaque facteur égal à 0, puis cherche x.'),
  solutionsError('une-seule', 'calcul', RULE_3, () => 'Les deux valeurs sont les mêmes. Chaque facteur donne sa propre solution : écris deux valeurs différentes.'),
];

// ——— Questions : le produit est affiché, on demande une solution ; « À toi de résoudre » pour un facteur ———
const saisieQ = (ex: Exercise): Question => ({
  kind: 'saisie',
  ex,
  promptLatex: `${productTex(m(ex))} \\quad\\text{la plus ${askWord(m(ex))} solution :}\\quad x = \\square`,
});
const factorEq = (ex: Exercise): Equation => equation([xt(fac(ex).a), cst(fac(ex).b)], [cst(0)]);
const solutionsQ = (ex: Exercise): Question =>
  solutionsQuestion(ex, [
    { a: m(ex).p, b: m(ex).q },
    { a: m(ex).r, b: m(ex).s },
  ]);
const customQuestion: CourseDef['customQuestion'] = (kind, ctx) => {
  const trap = errors.find((x) => x.id === ctx.trapErrorType);
  const ex = trap ? trap.trap(ctx.level, ctx.rng) : generate(ctx.level, ctx.rng);
  if (kind === 'resoudre') {
    // l'équation à résoudre est un facteur du produit : la consigne le dit
    const f = fac(ex);
    const consigne = `Dans ${productText(m(ex))}, cherche quand le facteur ${factorText(f.a, f.b)} vaut 0 : résous ${factorText(f.a, f.b)} = 0, ligne par ligne, jusqu'à avoir x tout seul.`;
    return { kind: 'resoudre', ex, start: factorEq(ex), consigne };
  }
  return kind === 'solutions' ? solutionsQ(ex) : saisieQ(ex);
};

const OTHER = (ex: Exercise): string => {
  const pr = m(ex);
  return `Cette valeur n’est pas une solution. Pour ${productText(pr)}, un facteur doit valoir 0 : ${factorText(pr.p, pr.q)} = 0 donne x = ${txt(roots(pr)[0])}, et ${factorText(pr.r, pr.s)} = 0 donne x = ${txt(roots(pr)[1])}.`;
};
function feedbackText(qu: Question, o: Outcome): string | null {
  if (o.correct || o.unfinished || o.errorFamily === 'ecriture' || qu.kind !== 'saisie') return null;
  const spec = specs.find((s) => s.id === o.errorType);
  if (spec) return spec.text(qu.ex);
  const g = Number(o.given.replace(/−/g, '-'));
  const found = Number.isInteger(g) ? specs.find((s) => s.detect(qu.ex, rat(g))) : undefined;
  return found ? found.text(qu.ex) : OTHER(qu.ex);
}

// ——— Leçon, réécrite le 2026-12-03 avec d'autres cas ———
const REGLE1 = '**Si un produit vaut 0, alors l’un de ses facteurs vaut 0.**';
const REGLE2 = '**Je mets chaque facteur égal à 0 et je cherche x : x + 6 = 0 donne x = −6.**';
const REGLE3 = '**Chaque facteur donne une solution : j’écris les deux.**';

const guess = choix(
  mk(1, 1, 4, 1, -1, 'max'),
  'À ton avis, quel nombre rend ce produit égal à 0 ?',
  options3(
    ['4', '(4 + 4)(4 − 1) = 8 × 3 = 24, pas 0. Cherche un nombre qui rend une des deux parenthèses égale à 0.'],
    ['−1', '(−1 + 4)(−1 − 1) = 3 × (−2) = −6, pas 0. Cherche un nombre qui rend une des deux parenthèses égale à 0.'],
    ['1', 'Oui : (1 + 4)(1 − 1) = 5 × 0 = 0. Le cours explique pourquoi, et s’il y en a d’autres.'],
  ),
  2,
  '(x + 4)(x − 1) = 0',
);

const produitNul: EtapeStep[] = [
  step('Les nombres qu’on multiplie s’appellent des **facteurs**.', {
    scene: linesScene(['', hl('7'), ' × ', hl('4'), ' = 28']),
  }),
  step('Si un facteur vaut 0, le produit vaut toujours 0.', {
    scene: linesScene(['9 × ', hl('0'), ' = 0'], ['', hl('0'), ' × 6 = 0']),
  }),
  step('Le facteur 6 n’est pas nul : c’est donc B qui vaut 0.', {
    scene: linesScene(['6 × B = 0']),
    after: linesScene(['6 × B = 0'], ['6 × ', hl('0'), ' = 0']),
    action: trouOf('Dans 6 × B = 0, le facteur B vaut [ ? ].', ['0', '6'], 0, {
      1: '6 × 6 = 36, pas 0. Pour que le produit soit 0, il faut que B soit 0.',
    }),
  }),
  step(undefined, { scene: linesScene(['A × B = 0'], ['A = 0   ou   B = 0']), rule: { n: 1, text: REGLE1 } }),
];

const facteur: EtapeStep[] = [
  step('Dans **(x + 6)(x − 2) = 0**, les facteurs sont **x + 6** et **x − 2**. Pour que le produit soit 0, il faut que **x + 6** vaille 0, ou que **x − 2** vaille 0.', {
    scene: linesScene(['(', hl('x + 6'), ')(', hl('x − 2'), ') = 0']),
  }),
  step('Je prends x + 6 et je le mets égal à 0 : le nombre qui, plus 6, donne 0 est −6.', {
    scene: linesScene(['(x + 6)(x − 2) = 0']),
    after: linesScene(['(x + 6)(x − 2) = 0'], ['x + 6 = 0'], ['x = ', hl('−6')]),
    action: trouOf('Si x + 6 = 0, alors x vaut [ ? ].', ['−6', '6'], 0, {
      1: '6 + 6 = 12, pas 0. Il faut un nombre qui, plus 6, donne 0 : c’est −6.',
    }),
  }),
  step('Pour trouver −6, je retire 6 des deux côtés. À droite, 0 − 6 passe sous zéro : on obtient −6.', {
    scene: linesScene(['x + 6 = 0'], ['x + 6 − 6 = 0 − 6'], ['x = ', hl('−6')]),
  }),
  step(undefined, { scene: linesScene(['x + 6 = 0'], ['x = −6']), rule: { n: 2, text: REGLE2 } }),
];

const deux: EtapeStep[] = [
  step('Dans **(x − 2)(x + 5) = 0**, il y a deux facteurs. Chacun peut valoir 0.', {
    scene: linesScene(['(x − 2)(x + 5) = 0'], ['x − 2 = 0   ou   x + 5 = 0']),
  }),
  step('x − 2 = 0 donne x = 2. x + 5 = 0 donne x = −5. Chaque facteur donne une solution.', {
    scene: linesScene(['(x − 2)(x + 5) = 0'], ['x − 2 = 0   ou   x + 5 = 0']),
    after: linesScene(['x − 2 = 0   ou   x + 5 = 0'], ['', hl('x = 2'), '   ou   ', hl('x = −5')]),
    action: trouOf('Cette équation a [ ? ] solutions.', ['deux', 'une'], 0, {
      1: 'Chaque facteur donne une solution : x − 2 = 0 donne 2, et x + 5 = 0 donne −5. Il y en a deux.',
    }),
  }),
  step('On note **S** la liste de toutes les solutions, de la plus petite à la plus grande, entre accolades { }.', {
    scene: linesScene(['x = 2   ou   x = −5'], [hl('S'), ' = {−5 ; 2}']),
  }),
  step(undefined, { scene: linesScene(['x = 2   ou   x = −5'], ['S = {−5 ; 2}']), rule: { n: 3, text: REGLE3 } }),
];

const exGuide = mk(1, 2, -10, 1, 4, 'min'); // (2x − 10)(x + 4) = 0 ; solutions −4 et 5

const parts: LessonPart[] = [
  texted(decouverte(guess), {
    title: 'Un produit égal à zéro',
    intro: ['Deux parenthèses collées veulent dire « fois ».', 'Ici, leur produit doit valoir 0 : tu cherches les nombres qui conviennent.'],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(RULE_1.label, produitNul),
  texted(
    decouverte(
      choix(
        mk(1, 1, 4, 1, -1, 'max'),
        'Dans quelle équation peut-on dire qu’un des facteurs vaut 0 ?',
        options3(
          ['Dans A, le produit vaut 0', 'Oui : un produit qui vaut 0 a un facteur nul.'],
          ['Dans B, le produit vaut 12', 'Pas forcément : 3 × 4 = 12, et aucun des deux facteurs n’est nul.'],
          ['Dans les deux', 'Dans B, le produit vaut 12, pas 0 : seule l’équation A a un facteur nul.'],
        ),
        0,
      ),
    ),
    {
      title: 'Comparer deux cas',
      intro: ['Regarde le nombre à droite du signe =.'],
      mention: NOT_COUNTED_UNDERSTAND,
      compare: {
        a: { label: 'Équation A', latex: '4 \\times B = 0' },
        b: { label: 'Équation B', latex: '4 \\times B = 12' },
        note: '',
        inPlace: true,
        highlight: { a: toks('4 × B = ', hl('0')), b: toks('4 × B = ', hl('12')) },
        after: ['Dans A, un facteur vaut 0 : c’est B.', 'Dans B, aucun facteur n’est forcément nul : 4 × 3 = 12.'],
      },
    },
  ),
  etapes(RULE_2.label, facteur),
  lecon(
    small(mk(1, 3, -12, 1, 5, 'max'), '3x − 12 = 0', 'Combien vaut x ?', [
      ['12', 'Il reste 3x = 12 : il faut encore diviser par 3.'],
      ['4', 'Oui : 3x = 12, donc x = 12 ÷ 3 = 4.'],
      ['−4', 'Le − 12 disparaît en ajoutant 12 des deux côtés : 3x = 12, donc x = 4, positif.'],
    ], 1),
  ),
  etapes(RULE_3.label, deux),
  lecon(
    small(mk(1, 1, 3, 1, -7, 'max'), '(x + 3)(x − 7) = 0', 'Quelles sont les solutions ?', [
      ['−3 et 7', 'Oui : x + 3 = 0 donne −3, et x − 7 = 0 donne 7.'],
      ['3 et −7', 'Pour x + 3 = 0, on retire 3 : x = −3, pas 3. Pour x − 7 = 0, on ajoute 7 : x = 7, pas −7.'],
      ['3 et 7', 'Pour x + 3 = 0, on retire 3 : x = −3, pas 3. L’autre valeur est juste : x − 7 = 0 donne x = 7.'],
    ], 0),
  ),
  texted(exemple({ ...(solutionsQ(exGuide) as Extract<Question, { kind: 'solutions' }>), guided: true as const }), {
    title: 'On le fait ensemble',
    subtitle: 'Trouve les solutions de (2x − 10)(x + 4) = 0 : une valeur pour chaque facteur. À chaque étape, une aide te dit quoi faire.',
  }),
  annonceFin(),
];

export const equationsProduitNul: CourseDef = {
  id: ID,
  moduleId: 'essais',
  order: 6,
  title: 'Équation produit nul',
  shortTitle: 'Produit nul',
  rule: RULE,
  parts,
  // pas de série de pratique : la pastille s'arrête avant l'exemple guidé
  lessonLength: parts.findIndex((x) => x.type === 'question' && x.activity === 'exemple'),
  unePhrase: true,
  // les deux solutions (S = { ▢ ; ▢ }) en alternance avec la résolution d'un facteur
  endExercises: { count: 5, kind: 'saisie', mix: ['solutions', 'resoudre', 'solutions', 'resoudre', 'solutions'] },
  formats: ['saisie', 'resoudre', 'solutions'],
  generate,
  errors,
  generalExplanation: (ex) => explanation(RULE, resolution(ex)),
  resolution,
  classes: SIGN_CLASSES,
  expectInteger: true,
  customQuestion,
  feedbackText,
  memo: {
    rule: RULE,
    ruleBullets: [
      'Si un produit vaut 0, l’un de ses facteurs vaut 0.',
      'Je mets chaque facteur égal à 0 et je cherche x.',
      'Chaque facteur donne une solution : j’écris les deux.',
    ],
    examples: ['(x + 2)(x − 3) = 0 ; x + 2 = 0 ou x − 3 = 0 ; x = −2 ou x = 3', '(2x − 8)(x + 1) = 0 ; 2x = 8 ou x = −1 ; x = 4 ou x = −1'],
    mistake: { wrong: '(x + 2)(x − 3) = 0, donc x = 2', why: 'x + 2 = 0 se résout en **retirant 2** : x = −2, et non 2. L’autre facteur donne x = 3.' },
    tip: 'Écris chaque facteur égal à 0 sur sa propre ligne, puis résous-le.',
  },
};
