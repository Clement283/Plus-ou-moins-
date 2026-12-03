// Cours 7 du module Équations et inéquations (déroulé guidé) : écrire un ensemble de solutions en intervalle.
// Découverte, 3 règles (bornes et ∞, crochet selon < ≤, ∞ toujours ouvert), 2 petites questions (lire un intervalle),
// une comparaison utile (x < 3 contre x ≤ 3), un exemple guidé (x > −2) puis 5 exercices en question « intervalle ».
// Fiche : docs/modules/02-equations-inequations/inequations-intervalles/fiche.md
// L'exercice garde la borne dans `expr` (num(b)) et `answer` ; le symbole et la borne sont dans `meta` ({ rel, b }).
import { num } from '../../math/expr';
import { relationLatex } from '../../math/equation';
import { type Interval, intervalLatex, intervalOfRelation } from '../../math/intervalle';
import { rat } from '../../math/rational';
import type { Rng } from '../../rng';
import { intervalleQuestion, type Strict } from '../../exercises/intervalle';
import type { Outcome, Question } from '../../exercises/types';
import type { CourseDef, ErrorDef, EtapeStep, Exercise, LessonPart, Level, Scene } from '../types';
import {
  NOT_COUNTED_GUESS, NOT_COUNTED_UNDERSTAND, SIGN_CLASSES, annonceFin, choix, decouverte, draw, etapes, exemple, explanation, hl, is,
  lecon, linesScene, makeExercise, options3, small, step, texted, toks, trouOf, txt,
} from '../calculs/shared';

const ID = 'inequations-intervalles';
const RULE = 'Les solutions s’écrivent en intervalle : crochet fermé si la borne est comprise, ouvert si elle est exclue, toujours ouvert contre ∞.';

// ——— Exercice : x rel b, à écrire en intervalle ———
type Range = [number, number];
const B_RANGE: Record<Level, Range> = { 1: [1, 9], 2: [10, 30], 3: [10, 99] };
const RELS: Strict[] = ['<', '<=', '>', '>='];
type Meta = { rel: Strict; b: number };
const meta = (ex: Exercise): Meta => ex.meta as unknown as Meta;
const mk = (level: Level, rel: Strict, b: number): Exercise => ({
  ...makeExercise(ID, level, num(b)),
  meta: { rel, b } as unknown as Record<string, unknown>,
});
function generate(level: Level, rng: Rng): Exercise {
  const rel = RELS[draw(rng, [0, 3])] as Strict;
  const negative = level === 1 ? rng() < 1 / 3 : rng() < 0.5;
  return mk(level, rel, draw(rng, B_RANGE[level]) * (negative ? -1 : 1));
}
const inequationLatex = (ex: Exercise): string => `x ${relationLatex(meta(ex).rel)} ${meta(ex).b}`;
const resolution = (ex: Exercise): string[] => [inequationLatex(ex), intervalLatex(intervalOfRelation(meta(ex).rel, rat(meta(ex).b)))];

// ——— Erreurs reconnues : celles de la question « intervalle » (ids de math/intervalle.ts) ; seule la borne au signe près se détecte sur un nombre ———
const RULE_1 = { n: 1, label: 'Les bornes et ∞', partIndex: 1 };
const RULE_2 = { n: 2, label: 'Crochet ouvert ou fermé', partIndex: 2 };
const RULE_3 = { n: 3, label: 'Le crochet contre ∞', partIndex: 4 };
type Rule = NonNullable<ErrorDef['rule']>;
const BOUND_SIGN = (ex: Exercise): string =>
  `La borne est le nombre de l’inégalité, avec son signe : ${txt(meta(ex).b)}, pas ${txt(-meta(ex).b)}.`;
const error = (id: string, family: ErrorDef['family'], rule: Rule, text: (ex: Exercise) => string, wrong?: (ex: Exercise) => number): ErrorDef => ({
  id,
  family,
  rule,
  detect: (ex, given) => (wrong ? ex.answer.n !== 0 && is(given, wrong(ex)) : false),
  explain: (ex) => explanation(text(ex), resolution(ex)),
  trap: (level, rng) => generate(level, rng),
  wrongValues: (ex) => (wrong ? [rat(wrong(ex))] : []),
});
const errors: ErrorDef[] = [
  error('signe-borne', 'signe', RULE_1, BOUND_SIGN, (ex) => -meta(ex).b),
  error('cote', 'ecriture', RULE_1, () => 'Le côté est faux. Avec < ou ≤, les valeurs vont vers la gauche, vers −∞. Avec > ou ≥, elles vont vers la droite, vers +∞.'),
  error('ordre', 'calcul', RULE_1, () => 'Les bornes sont à l’envers. Écris la plus petite à gauche et la plus grande à droite.'),
  error('crochet', 'ecriture', RULE_2, () => 'Un crochet est faux. Avec ≤ ou ≥, la borne est comprise : crochet fermé. Avec < ou >, elle est exclue : crochet ouvert.'),
  error('crochet-infini', 'ecriture', RULE_3, () => 'Le crochet contre ∞ est faux. On n’atteint jamais l’infini : ce crochet est toujours ouvert.'),
];

// ——— Questions faites à la main ———
const saisieQ = (ex: Exercise): Question => ({
  kind: 'saisie',
  ex,
  promptLatex: `${inequationLatex(ex)} \\quad\\text{la borne de l’intervalle est}\\quad \\square`,
});
const customQuestion: CourseDef['customQuestion'] = (kind, ctx) => {
  const ex = generate(ctx.level, ctx.rng);
  return kind === 'intervalle' ? intervalleQuestion(ex, meta(ex).rel, meta(ex).b) : saisieQ(ex);
};

function feedbackText(q: Question, o: Outcome): string | null {
  if (o.correct || o.unfinished || o.errorFamily === 'ecriture' || q.kind !== 'saisie') return null;
  if (o.errorType === 'signe-borne') return BOUND_SIGN(q.ex);
  return `La borne est le nombre qui est dans l’inégalité : ici ${txt(meta(q.ex).b)}.`;
}

// ——— Leçon ———
const REGLE1 = '**Vers la gauche, −∞. Vers la droite, +∞. La plus petite borne s’écrit à gauche.**';
const REGLE2 = '**Borne comprise (≤ ou ≥) : crochet fermé, tourné vers la borne. Borne exclue (< ou >) : crochet ouvert, tourné à l’opposé.**';
const REGLE3 = '**Contre ∞, le crochet est toujours ouvert, même quand l’autre borne est comprise.**';

/** Une scène en lignes d'écriture, avec un ou deux intervalles coloriés sur la droite graduée (rond plein : borne comprise). */
const ivScene = (calcs: (string | ReturnType<typeof hl>)[][], ...intervals: Interval[]): Scene => ({ ...linesScene(...calcs), interval: { intervals } });
const iv = (rel: Strict, b: number): Interval => intervalOfRelation(rel, rat(b));

const guess = choix(
  mk(1, '<', 3),
  'Peut-on écrire toutes les solutions de x < 3, une par une ?',
  options3(
    ['Oui : 2, 1 et 0', 'Et −1, −2, −3 ? Et 2,5 ? Il y en a beaucoup trop pour les écrire.'],
    ['Non, il y en a trop', '2, 1, 0, −1, 1,5… : on ne s’arrête jamais.'],
    ['Oui : seulement 2', '2 est une solution, mais 1, 0 et −5 aussi : il y en a trop.'],
  ),
  1,
  'x < 3',
);

const bornes: EtapeStep[] = [
  step('Les solutions de **x < 3** sont tous les nombres plus petits que 3. Ils vont **vers la gauche**, sans jamais s’arrêter.', {
    scene: ivScene([['x < 3']], iv('<', 3)),
  }),
  step('Vers la gauche, il n’y a pas de dernier nombre : on écrit **−∞**, qui se lit « moins l’infini ». Le 3 est l’autre borne.', {
    scene: ivScene([['x < 3'], [']', hl('−∞'), ' , 3[']], iv('<', 3)),
  }),
  step('Pour x > 3, les valeurs vont vers la droite : la borne de droite est +∞.', {
    scene: ivScene([['x > 3']], iv('>', 3)),
    after: ivScene([['x > 3'], [']3 , ', hl('+∞'), '[']], iv('>', 3)),
    action: trouOf('Pour x > 3, la borne de droite est [ ? ].', ['−∞', '+∞'], 1, {
      0: '−∞ est tout à gauche. Pour x > 3, les valeurs vont vers la droite, donc vers +∞.',
    }),
  }),
  step(undefined, { scene: ivScene([['x > 3'], [']3 , ', hl('+∞'), '[']], iv('>', 3)), rule: { n: 1, text: REGLE1 } }),
];

const crochets: EtapeStep[] = [
  step('Dans **x ≥ 2** (x plus grand **ou égal** à 2), 2 est une solution : la borne est **comprise**. Son crochet est **fermé**, tourné vers le 2.', {
    scene: ivScene([['x ≥ ', hl('2')], [hl('['), '2 , +∞[']], iv('>=', 2)),
  }),
  step('Dans **x > 2**, 2 n’est pas une solution : la borne est **exclue**. Son crochet est **ouvert**, tourné à l’opposé du 2.', {
    scene: ivScene([['x > ', hl('2')], [hl(']'), '2 , +∞[']], iv('>', 2)),
  }),
  step('Dans x < 5, 5 n’est pas une solution : son crochet est ouvert.', {
    scene: ivScene([['x < 5']], iv('<', 5)),
    after: ivScene([['x < 5'], [']−∞ , 5', hl('[')]], iv('<', 5)),
    action: trouOf('Dans x < 5, le crochet de la borne 5 est [ ? ].', ['fermé', 'ouvert'], 1, {
      0: 'Un crochet fermé garde le 5 dans l’intervalle. Or 5 n’est pas une solution de x < 5.',
    }),
  }),
  step(undefined, { scene: ivScene([['x ≥ 2'], [hl('['), '2 , +∞[']], iv('>=', 2)), rule: { n: 2, text: REGLE2 } }),
];

const infini: EtapeStep[] = [
  step('**∞ n’est pas un nombre** : on s’en approche sans jamais l’atteindre. Un crochet fermé le garderait dans l’intervalle : c’est impossible.', {
    scene: ivScene([['x ≥ 4']], iv('>=', 4)),
  }),
  step('Dans x ≥ 4, le 4 est compris, mais +∞ n’est jamais atteint : son crochet est ouvert.', {
    scene: ivScene([['x ≥ 4']], iv('>=', 4)),
    after: ivScene([['x ≥ 4'], ['[4 , +∞', hl('[')]], iv('>=', 4)),
    action: trouOf('Dans x ≥ 4, le crochet de +∞ est [ ? ].', ['fermé', 'ouvert'], 1, {
      0: '+∞ n’est pas un nombre : on ne peut pas le garder dans l’intervalle. Son crochet est ouvert.',
    }),
  }),
  step(undefined, { scene: ivScene([['x ≤ 5'], [hl(']'), '−∞ , 5]']], iv('<=', 5)), rule: { n: 3, text: REGLE3 } }),
];

const exGuide = mk(1, '>', -2); // x > −2, ]−2 , +∞[

const parts: LessonPart[] = [
  texted(decouverte(guess), {
    title: 'Beaucoup de solutions',
    intro: ['**x < 3** se lit « x est plus petit que 3 ». Beaucoup de nombres conviennent.', 'On écrit l’**ensemble des solutions** avec un **intervalle** : ses deux bouts, ou **bornes**, entre crochets.'],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(RULE_1.label, bornes),
  etapes(RULE_2.label, crochets),
  lecon(
    small(mk(1, '>=', -1), '[−1 , +\\infty[', 'Quelle inégalité donne cet intervalle ?', [
      ['x > −1', 'Avec > le crochet serait ouvert : ]−1 , +∞[. Ici il est fermé sur −1.'],
      ['x ≤ −1', 'Les valeurs vont vers +∞, donc vers la droite : ce sont les nombres plus grands que −1.'],
      ['x ≥ −1', 'Oui : le crochet est fermé sur −1, donc −1 est compris, et les valeurs vont vers +∞.'],
    ], 2),
  ),
  etapes(RULE_3.label, infini),
  lecon(
    small(mk(1, '<=', 2), 'x \\leqslant 2', 'Quel est l’intervalle des solutions ?', [
      ['[−∞ , 2]', 'Contre −∞, le crochet est toujours ouvert : −∞ n’est pas un nombre.'],
      [']−∞ , 2]', 'Oui : 2 est compris (crochet fermé), et −∞ garde un crochet ouvert.'],
      [']2 , +∞[', 'Ce sont les nombres plus grands que 2. Pour x ≤ 2, ils sont plus petits.'],
    ], 1),
  ),
  texted(
    decouverte(
      choix(
        mk(1, '<=', 3),
        'Dans laquelle des deux inégalités le nombre 3 est-il une solution ?',
        options3(
          ['Dans les deux', 'Le symbole change tout : < exclut 3, ≤ le garde.'],
          ['Dans A, x < 3', 'Dans A, 3 n’est pas plus petit que 3 : il est exclu.'],
          ['Dans B, x ≤ 3', 'Oui : dans B, 3 ≤ 3 est vrai, donc 3 est compris.'],
        ),
        2,
      ),
    ),
    {
      title: 'Comparer deux cas',
      intro: ['Regarde le symbole : < ou ≤.'],
      mention: NOT_COUNTED_UNDERSTAND,
      compare: {
        a: { label: 'Inégalité A', latex: 'x < 3' },
        b: { label: 'Inégalité B', latex: 'x \\leqslant 3' },
        note: '',
        inPlace: true,
        highlight: { a: toks('x ', hl('<'), ' 3'), b: toks('x ', hl('≤'), ' 3') },
        after: ['Dans A, 3 est exclu : ]−∞ , 3[.', 'Dans B, 3 est compris : ]−∞ , 3].'],
      },
    },
  ),
  texted(exemple({ ...intervalleQuestion(exGuide, '>', -2), guided: true }), {
    title: 'On le fait ensemble',
    subtitle: 'Écris l’intervalle des solutions de x > −2. À chaque étape, une aide te dit quoi faire.',
  }),
  annonceFin(),
];

export const inequationsIntervalles: CourseDef = {
  id: ID,
  moduleId: 'essais',
  order: 7,
  title: 'Écrire un ensemble de solutions en intervalle',
  shortTitle: 'Intervalles',
  rule: RULE,
  parts,
  // pas de série de pratique : la pastille s'arrête avant l'exemple guidé
  lessonLength: parts.findIndex((p) => p.type === 'question' && p.activity === 'exemple'),
  unePhrase: true,
  // « intervalle » : l'élève retourne les crochets et tape les bornes ; 3 formats pour que la révision garde 3 questions
  endExercises: { count: 5, kind: 'saisie', mix: ['intervalle', 'intervalle', 'intervalle', 'intervalle', 'intervalle'] },
  formats: ['saisie', 'intervalle', 'intervalle'],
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
      'Vers la gauche, −∞ ; vers la droite, +∞. La plus petite borne s’écrit à gauche.',
      'Borne comprise (≤ ou ≥) : crochet fermé. Borne exclue (< ou >) : crochet ouvert.',
      'Contre ∞, le crochet est toujours ouvert.',
    ],
    examples: ['x < 3 ; ]−∞ , 3[', 'x ≥ 2 ; [2 , +∞['],
    mistake: { wrong: 'x ≥ 2 écrit [2 , +∞]', why: '+∞ n’est pas un nombre : contre ∞, le crochet est **toujours ouvert**. On écrit [2 , +∞[.' },
    tip: 'Demande-toi : la borne est-elle une solution ? Oui : crochet fermé. Non, ou si c’est ∞ : crochet ouvert.',
  },
};
