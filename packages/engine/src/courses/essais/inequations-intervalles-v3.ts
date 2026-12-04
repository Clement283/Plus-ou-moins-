// Cours 7 du module Équations et inéquations (déroulé guidé) : écrire un ensemble de solutions en intervalle.
// Version 3 (règles du skill du 2026-12-04) : découverte, 3 règles (bornes et ∞, crochet selon < ≤, ∞ toujours ouvert), 2 petites questions (lire, écrire un intervalle),
// un exemple guidé (x ≤ −4) puis 5 exercices en question « intervalle ». Plus de comparaison (les écrans des crochets la font déjà).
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
  NOT_COUNTED_GUESS, SIGN_CLASSES, annonceFin, choix, decouverte, draw, etapes, exemple, explanation, hl, is,
  lecon, linesScene, makeExercise, options3, small, step, texted, trouOf, txt,
} from '../calculs/shared';

const ID = 'inequations-intervalles-v3';
const RULE = 'Les solutions s’écrivent en intervalle : crochet fermé si la borne est une solution, ouvert si elle n’en est pas une, toujours ouvert contre ∞.';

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
const RULE_2 = { n: 2, label: 'Crochet ouvert ou fermé', partIndex: 3 };
const RULE_3 = { n: 3, label: 'Le crochet contre ∞', partIndex: 5 };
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
  error('crochet', 'ecriture', RULE_2, () => 'Un crochet est faux. Avec ≤ ou ≥, la borne est une solution : crochet fermé. Avec < ou >, elle n’en est pas une : crochet ouvert.'),
  error('crochet-infini', 'ecriture', RULE_3, () => 'Le crochet contre ∞ est faux. ∞ n’est pas un nombre : son crochet est toujours ouvert.'),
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
const REGLE2 = '**Borne qui est une solution (≤ ou ≥) : crochet fermé, il l’enferme. Borne qui n’en est pas une (< ou >) : crochet ouvert, il la laisse dehors.**';
const REGLE3 = '**Contre ∞, le crochet est toujours ouvert, même si l’autre borne est fermée.**';

/** Une scène en lignes d'écriture, avec un ou deux intervalles coloriés sur la droite graduée. */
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

// Règle 1 : les bornes, sans crochets (ils viennent à la règle 2).
const bornes: EtapeStep[] = [
  step('Pour x < 4, les solutions vont vers la gauche, sans jamais s’arrêter. On les écrit avec un **intervalle** : les deux bouts, ou **bornes**, séparés par une virgule.', {
    scene: ivScene([['x < 4']], iv('<', 4)),
  }),
  step('Vers la gauche, rien ne s’arrête : la borne de gauche est **−∞**, qui se lit « moins l’infini ». L’autre borne est 4.', {
    scene: ivScene([['x < 4'], [hl('−∞'), ' , 4']], iv('<', 4)),
  }),
  step('Pour x > 5, les valeurs vont vers la droite : la borne de droite est +∞.', {
    scene: ivScene([['x > 5']], iv('>', 5)),
    after: ivScene([['x > 5'], ['5 , ', hl('+∞')]], iv('>', 5)),
    action: trouOf('Pour x > 5, la borne de droite est [ ? ].', ['−∞', '+∞'], 1, {
      0: '−∞ est tout à gauche. Pour x > 5, les valeurs vont vers la droite : choisis +∞.',
    }),
  }),
  step(undefined, { scene: ivScene([['x > 5'], ['5 , ', hl('+∞')]], iv('>', 5)), rule: { n: 1, text: REGLE1 } }),
];

// Règle 2 : un seul couple de mots, fermé / ouvert, défini avant d’être demandé.
const crochets: EtapeStep[] = [
  step('Dans **x ≥ 6** (x plus grand ou égal à 6), le 6 est une solution. On le met dans un crochet **fermé** : il enferme le 6.', {
    scene: ivScene([['x ≥ ', hl('6')], [hl('['), '6 , +∞']], iv('>=', 6)),
  }),
  step('Dans **x > 6**, le 6 n’est pas une solution. On le met dans un crochet **ouvert** : il laisse le 6 dehors.', {
    scene: ivScene([['x > ', hl('6')], [hl(']'), '6 , +∞']], iv('>', 6)),
  }),
  step('Dans x < 8, le 8 n’est pas une solution.', {
    scene: ivScene([['x < 8']], iv('<', 8)),
    after: ivScene([['x < 8'], ['−∞ , 8', hl('[')]], iv('<', 8)),
    action: trouOf('Dans x < 8, le crochet du 8 est [ ? ].', ['ouvert', 'fermé'], 0, {
      1: 'Un crochet fermé enferme le 8. Or 8 n’est pas une solution de x < 8 : choisis ouvert.',
    }),
  }),
  step(undefined, { scene: ivScene([['x ≥ 6'], [hl('['), '6 , +∞']], iv('>=', 6)), rule: { n: 2, text: REGLE2 } }),
];

// Règle 3 : le crochet contre ∞ ; les deux crochets s’écrivent enfin.
const infini: EtapeStep[] = [
  step('**∞ n’est pas un nombre** : son crochet est toujours ouvert. Même pour x ≥ 9, qui a un crochet fermé sur le 9.', {
    scene: ivScene([['x ≥ 9'], ['[9 , +∞', hl('[')]], iv('>=', 9)),
  }),
  step('Pour x ≤ 2, les valeurs vont vers la gauche, et le 2 est une solution.', {
    scene: ivScene([['x ≤ 2']], iv('<=', 2)),
    after: ivScene([['x ≤ 2'], [hl(']'), '−∞ , 2]']], iv('<=', 2)),
    action: trouOf('Dans x ≤ 2, le crochet de −∞ est [ ? ].', ['fermé', 'ouvert'], 1, {
      0: '−∞ n’est pas un nombre : un crochet fermé l’enfermerait dans l’intervalle. Choisis ouvert.',
    }),
  }),
  step(undefined, { scene: ivScene([['x ≤ 7'], [hl(']'), '−∞ , 7]']], iv('<=', 7)), rule: { n: 3, text: REGLE3 } }),
];

const exGuide = mk(1, '<=', -4); // x ≤ −4, ]−∞ , −4]

const parts: LessonPart[] = [
  texted(decouverte(guess), {
    title: 'Beaucoup de solutions',
    intro: ['**x > 5** se lit « x est plus grand que 5 ». Ses solutions rangées ensemble forment l’**ensemble des solutions**.'],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(RULE_1.label, bornes),
  texted(
    decouverte(
      choix(
        mk(1, '>', 2),
        'Le nombre 2 est-il une solution de x > 2 ?',
        options3(
          ['Oui, 2 convient', '2 n’est pas plus grand que 2 : il ne convient pas.'],
          ['Non, il faut un nombre plus grand', 'Non : 2 n’est pas plus grand que 2. Par exemple 3, 2,5 ou 2,01 conviennent.'],
          ['Oui, comme 3', '3 est plus grand que 2, mais 2 n’est pas plus grand que 2.'],
        ),
        1,
        'x > 2',
      ),
    ),
    {
      title: 'Le bout est-il une solution ?',
      intro: ['Une borne est-elle toujours une solution ?'],
      mention: NOT_COUNTED_GUESS,
    },
  ),
  etapes(RULE_2.label, crochets),
  lecon(
    small(mk(1, '>=', -3), 'x ≥ −3', 'Dans x ≥ −3, quel est le crochet du −3 ?', [
      ['Ouvert : ]−3', 'Un crochet ouvert laisse le −3 dehors. Or −3 est une solution de x ≥ −3.'],
      ['On ne peut pas le savoir', 'Si : le symbole ≥ dit que −3 est une solution.'],
      ['Fermé : [−3', 'Oui : −3 est une solution, le crochet l’enferme.'],
    ], 2),
  ),
  etapes(RULE_3.label, infini),
  lecon(
    small(mk(1, '>=', 3), 'x ≥ 3', 'Quel est l’intervalle des solutions ?', [
      [']3 , +∞[', '3 est une solution de x ≥ 3 : son crochet doit être fermé.'],
      ['[3 , +∞[', 'Oui : le 3 est enfermé (fermé) et +∞ n’est pas un nombre (ouvert).'],
      ['[3 , +∞]', 'Le crochet de +∞ est faux : ∞ n’est pas un nombre, son crochet est toujours ouvert.'],
    ], 1),
  ),
  texted(exemple({ ...intervalleQuestion(exGuide, '<=', -4), guided: true }), {
    title: 'On le fait ensemble',
    subtitle: 'Écris l’intervalle des solutions de x ≤ −4. À chaque étape, une aide te dit quoi faire.',
  }),
  annonceFin(),
];

export const inequationsIntervallesV3: CourseDef = {
  id: ID,
  moduleId: 'essais',
  order: 7,
  title: 'Écrire un ensemble de solutions en intervalle (version 3)',
  shortTitle: 'Intervalles v3',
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
      'Borne qui est une solution (≤ ou ≥) : crochet fermé. Borne qui n’en est pas une (< ou >) : crochet ouvert.',
      'Contre ∞, le crochet est toujours ouvert.',
    ],
    examples: ['x < 4 ; ]−∞ , 4[', 'x ≥ 6 ; [6 , +∞['],
    mistake: { wrong: 'x ≥ 6 écrit [6 , +∞]', why: '∞ n’est pas un nombre : son crochet est **toujours ouvert**. On écrit [6 , +∞[.' },
    tip: 'Demande-toi : la borne est-elle une solution ? Oui : crochet fermé. Non, ou si c’est ∞ : crochet ouvert.',
  },
};
