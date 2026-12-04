// VERSION 1 (gardée à côté de la version 2 pour comparer) — cours 7 du module Équations et inéquations (déroulé guidé) : écrire un ensemble de solutions en intervalle.
// Découverte, 3 règles (bornes et ∞, crochet selon < ≤, ∞ toujours ouvert), 2 petites questions (lire un intervalle),
// une comparaison utile (x > 7 contre x ≥ 7), un exemple guidé (x ≤ −4) puis 5 exercices en question « intervalle ».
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

const ID = 'inequations-intervalles-v1';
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
  mk(1, '>', 5),
  'Peut-on écrire toutes les solutions de x > 5, une par une ?',
  options3(
    ['Oui : 6, 7 et 8', 'Et 9, 100, 5,5 ? Il y en a beaucoup trop pour les écrire.'],
    ['Oui : seulement 6', '6 est une solution, mais 7, 8 et 100 aussi : il y en a trop.'],
    ['Non, il y en a trop', '6, 7, 100, 5,5… : on ne s’arrête jamais.'],
  ),
  2,
  'x > 5',
);

const bornes: EtapeStep[] = [
  step('Les solutions de **x < 4** sont tous les nombres plus petits que 4. Ils vont **vers la gauche**, sans jamais s’arrêter.', {
    scene: ivScene([['x < 4']], iv('<', 4)),
  }),
  step('Vers la gauche, il n’y a pas de dernier nombre : on écrit **−∞**, qui se lit « moins l’infini ». Le 4 est l’autre borne.', {
    scene: ivScene([['x < 4'], [']', hl('−∞'), ' , 4[']], iv('<', 4)),
  }),
  step('Pour x > 4, les valeurs vont vers la droite : la borne de droite est +∞.', {
    scene: ivScene([['x > 4']], iv('>', 4)),
    after: ivScene([['x > 4'], [']4 , ', hl('+∞'), '[']], iv('>', 4)),
    action: trouOf('Pour x > 4, la borne de droite est [ ? ].', ['−∞', '+∞'], 1, {
      0: '−∞ est tout à gauche. Pour x > 4, les valeurs vont vers la droite, donc vers +∞.',
    }),
  }),
  step(undefined, { scene: ivScene([['x > 4'], [']4 , ', hl('+∞'), '[']], iv('>', 4)), rule: { n: 1, text: REGLE1 } }),
];

const crochets: EtapeStep[] = [
  step('Dans **x ≥ 6** (x plus grand **ou égal** à 6), 6 est une solution : la borne est **comprise**. Son crochet est **fermé**, tourné vers le 6.', {
    scene: ivScene([['x ≥ ', hl('6')], [hl('['), '6 , +∞[']], iv('>=', 6)),
  }),
  step('Dans **x > 6**, 6 n’est pas une solution : la borne est **exclue**. Son crochet est **ouvert**, tourné à l’opposé du 6.', {
    scene: ivScene([['x > ', hl('6')], [hl(']'), '6 , +∞[']], iv('>', 6)),
  }),
  step('Dans x < 8, 8 n’est pas une solution : son crochet est ouvert.', {
    scene: ivScene([['x < 8']], iv('<', 8)),
    after: ivScene([['x < 8'], [']−∞ , 8', hl('[')]], iv('<', 8)),
    action: trouOf('Dans x < 8, le crochet de la borne 8 est [ ? ].', ['fermé', 'ouvert'], 1, {
      0: 'Un crochet fermé garde le 8 dans l’intervalle. Or 8 n’est pas une solution de x < 8.',
    }),
  }),
  step(undefined, { scene: ivScene([['x ≥ 6'], [hl('['), '6 , +∞[']], iv('>=', 6)), rule: { n: 2, text: REGLE2 } }),
];

const infini: EtapeStep[] = [
  step('**∞ n’est pas un nombre** : on s’en approche sans jamais l’atteindre. Un crochet fermé le garderait dans l’intervalle : c’est impossible.', {
    scene: ivScene([['x ≥ 9']], iv('>=', 9)),
  }),
  step('Dans x ≥ 9, le 9 est compris, mais +∞ n’est jamais atteint : son crochet est ouvert.', {
    scene: ivScene([['x ≥ 9']], iv('>=', 9)),
    after: ivScene([['x ≥ 9'], ['[9 , +∞', hl('[')]], iv('>=', 9)),
    action: trouOf('Dans x ≥ 9, le crochet de +∞ est [ ? ].', ['fermé', 'ouvert'], 1, {
      0: '+∞ n’est pas un nombre : on ne peut pas le garder dans l’intervalle. Son crochet est ouvert.',
    }),
  }),
  step(undefined, { scene: ivScene([['x ≤ 7'], [hl(']'), '−∞ , 7]']], iv('<=', 7)), rule: { n: 3, text: REGLE3 } }),
];

const exGuide = mk(1, '<=', -4); // x ≤ −4, ]−∞ , −4]

const parts: LessonPart[] = [
  texted(decouverte(guess), {
    title: 'Beaucoup de solutions',
    intro: ['**x > 5** se lit « x est plus grand que 5 ». Beaucoup de nombres conviennent.', 'On écrit l’**ensemble des solutions** avec un **intervalle** : ses deux bouts, ou **bornes**, entre crochets.'],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(RULE_1.label, bornes),
  etapes(RULE_2.label, crochets),
  lecon(
    small(mk(1, '>=', -3), '[−3 , +\\infty[', 'Quelle inégalité donne cet intervalle ?', [
      ['x ≥ −3', 'Oui : le crochet est fermé sur −3, donc −3 est compris, et les valeurs vont vers +∞.'],
      ['x > −3', 'Avec > le crochet serait ouvert : ]−3 , +∞[. Ici il est fermé sur −3.'],
      ['x ≤ −3', 'Les valeurs vont vers +∞, donc vers la droite : ce sont les nombres plus grands que −3.'],
    ], 0),
  ),
  etapes(RULE_3.label, infini),
  lecon(
    small(mk(1, '<', 6), 'x < 6', 'Quel est l’intervalle des solutions ?', [
      ['[−∞ , 6[', 'Contre −∞, le crochet est toujours ouvert : −∞ n’est pas un nombre.'],
      [']−∞ , 6[', 'Oui : 6 est exclu et −∞ n’est pas un nombre : les deux crochets sont ouverts.'],
      [']−∞ , 6]', '6 n’est pas une solution de x < 6 : son crochet est ouvert.'],
    ], 1),
  ),
  texted(
    decouverte(
      choix(
        mk(1, '>=', 7),
        'Dans laquelle des deux inégalités le nombre 7 est-il une solution ?',
        options3(
          ['Dans B, x ≥ 7', 'Oui : dans B, 7 ≥ 7 est vrai, donc 7 est compris.'],
          ['Dans A, x > 7', 'Dans A, 7 n’est pas plus grand que 7 : il est exclu.'],
          ['Dans les deux', 'Le symbole change tout : > exclut 7, ≥ le garde.'],
        ),
        0,
      ),
    ),
    {
      title: 'Comparer deux cas',
      intro: ['Regarde le symbole : > ou ≥.'],
      mention: NOT_COUNTED_UNDERSTAND,
      compare: {
        a: { label: 'Inégalité A', latex: 'x > 7' },
        b: { label: 'Inégalité B', latex: 'x \\geqslant 7' },
        note: '',
        inPlace: true,
        highlight: { a: toks('x ', hl('>'), ' 7'), b: toks('x ', hl('≥'), ' 7') },
        after: ['Dans A, 7 est exclu : ]7 , +∞[.', 'Dans B, 7 est compris : [7 , +∞[.'],
      },
    },
  ),
  texted(exemple({ ...intervalleQuestion(exGuide, '<=', -4), guided: true }), {
    title: 'On le fait ensemble',
    subtitle: 'Écris l’intervalle des solutions de x ≤ −4. À chaque étape, une aide te dit quoi faire.',
  }),
  annonceFin(),
];

export const inequationsIntervallesV1: CourseDef = {
  id: ID,
  moduleId: 'essais',
  order: 7,
  title: 'Écrire un ensemble de solutions en intervalle (version 1)',
  shortTitle: 'Intervalles v1',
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
    examples: ['x < 4 ; ]−∞ , 4[', 'x ≥ 6 ; [6 , +∞['],
    mistake: { wrong: 'x ≥ 6 écrit [6 , +∞]', why: '+∞ n’est pas un nombre : contre ∞, le crochet est **toujours ouvert**. On écrit [6 , +∞[.' },
    tip: 'Demande-toi : la borne est-elle une solution ? Oui : crochet fermé. Non, ou si c’est ∞ : crochet ouvert.',
  },
};
