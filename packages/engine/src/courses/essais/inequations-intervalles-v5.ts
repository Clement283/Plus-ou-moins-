// Cours 7 du module Équations et inéquations, version 5 (écrite avec le seul skill, à l'aveugle) : écrire un ensemble de solutions en intervalle.
// Déroulé guidé : accroche (deviner), 3 règles (les bornes, les crochets, le crochet contre ∞), 2 petites questions,
// une question pour deviner avant la règle des crochets (à la place d'une comparaison : les écrans de la règle montrent les deux cas),
// un exemple guidé (l'écran des exercices avec l'aide affichée d'office) puis les 5 exercices de fin.
// Fiche : docs/modules/02-equations-inequations/inequations-intervalles/fiche.md (section « Fiche »).
// L'exercice n'a pas de calcul : la borne est dans `expr` et `answer`, le symbole et la borne dans `meta` ({ rel, b }).
// Les `ErrorDef` sont écrites à la main (`detect` toujours faux, `wrongValues` vide) : l'intervalle est jugé par le moteur (`judgeInterval`),
// dont les identifiants sont repris tels quels (cote, ordre, signe-borne, crochet, crochet-infini).
import { num } from '../../math/expr';
import { type Relation, relationLatex } from '../../math/equation';
import { type Interval, intervalLatex, intervalOfRelation, intervalText } from '../../math/intervalle';
import { rat } from '../../math/rational';
import type { Rng } from '../../rng';
import type { Outcome, Question } from '../../exercises/types';
import { type Strict, intervalleQuestion } from '../../exercises/intervalle';
import type { CourseDef, ErrorDef, EtapeStep, Exercise, LessonPart, Level, Scene, SceneToken } from '../types';
import {
  NOT_COUNTED_GUESS, SIGN_CLASSES, annonceFin, choix, decouverte, draw, etapes, exemple, explanation, hl, lecon, linesScene,
  makeExercise, options3, small, step, texted, trouOf, txt,
} from '../calculs/shared';

const ID = 'inequations-intervalles-v5';
const RULE = 'Un ensemble de solutions s’écrit en intervalle : les bornes de la plus petite à la plus grande, le crochet tourné vers une borne incluse, jamais vers ∞.';

// ——— Exercice : x rel b, S = intervalle ———
const B_RANGE: Record<Level, [number, number]> = { 1: [1, 9], 2: [10, 30], 3: [10, 99] };
const NEGATIVE_SHARE: Record<Level, number> = { 1: 1 / 3, 2: 0.5, 3: 0.5 };
const SYMBOLS: Strict[] = ['<', '<=', '>', '>='];
type Form = { rel: Strict; negative: boolean };
/** Les formes des 5 exercices de fin (rang 0 à 4) : chaque symbole, +∞ et −∞, une borne négative. */
const FORMS: Form[] = [
  { rel: '>=', negative: false }, // [b , +∞[
  { rel: '<', negative: false }, //  ]−∞ , b[
  { rel: '<=', negative: true }, //  ]−∞ , −b]
  { rel: '>', negative: true }, //   ]−b , +∞[
  { rel: '<=', negative: false }, // ]−∞ , b]
];
const meta = (ex: Exercise): { rel: Strict; b: number } => ex.meta as { rel: Strict; b: number };
const mk = (level: Level, rel: Strict, b: number): Exercise => ({ ...makeExercise(ID, level, num(b)), meta: { rel, b } });
export const intervalExercise = mk;
function generate(level: Level, rng: Rng, form?: Partial<Form>): Exercise {
  const rel = form?.rel ?? SYMBOLS[Math.floor(rng() * SYMBOLS.length)]!;
  const negative = form?.negative ?? rng() < NEGATIVE_SHARE[level];
  return mk(level, rel, draw(rng, B_RANGE[level]) * (negative ? -1 : 1));
}
const intervalOf = (ex: Exercise): Interval => intervalOfRelation(meta(ex).rel, rat(meta(ex).b));
const relText = (rel: Relation): string => ({ '=': '=', '<': '<', '<=': '≤', '>': '>', '>=': '≥' })[rel];
const inequalityText = (ex: Exercise): string => `x ${relText(meta(ex).rel)} ${txt(meta(ex).b)}`;
function resolution(ex: Exercise): string[] {
  return [`x ${relationLatex(meta(ex).rel)} ${txt(meta(ex).b).replace(/−/g, '-')}`, `S = ${intervalLatex(intervalOf(ex))}`];
}

// ——— Erreurs reconnues et leurs messages (concrets : le cas en toutes lettres) ———
const RULE_1 = { n: 1, label: 'Les deux bornes', partIndex: 1 };
const RULE_2 = { n: 2, label: 'Les crochets', partIndex: 4 };
const RULE_3 = { n: 3, label: 'Le crochet contre ∞', partIndex: 6 };
const toLeft = (ex: Exercise): boolean => meta(ex).rel === '<' || meta(ex).rel === '<=';
const included = (ex: Exercise): boolean => meta(ex).rel === '<=' || meta(ex).rel === '>=';
const infinity = (ex: Exercise): string => (toLeft(ex) ? '−∞' : '+∞');

/** Le message de chaque erreur, sur l'exercice `ex` (l'inéquation de départ et sa borne sont nommées). */
const MESSAGES: Record<string, (ex: Exercise) => string> = {
  cote: (ex) =>
    `Dans ${inequalityText(ex)}, les nombres sont plus ${toLeft(ex) ? 'petits' : 'grands'} que ${txt(meta(ex).b)} : ils vont vers la ${toLeft(ex) ? 'gauche' : 'droite'}. ` +
    `Le bout sans fin est ${infinity(ex)}, du côté ${toLeft(ex) ? 'gauche' : 'droite'} ; ${txt(meta(ex).b)} est de l’autre côté.`,
  ordre: (ex) =>
    `Les bornes sont à l’envers : la plus petite s’écrit à gauche. Pour ${inequalityText(ex)}, écris ${toLeft(ex) ? `−∞ puis ${txt(meta(ex).b)}` : `${txt(meta(ex).b)} puis +∞`}.`,
  'signe-borne': (ex) =>
    `Le signe de la borne est faux : dans ${inequalityText(ex)}, la borne est ${txt(meta(ex).b)}, pas ${txt(-meta(ex).b)}. Recopie le nombre avec son signe.`,
  crochet: (ex) =>
    included(ex)
      ? `Le crochet de ${txt(meta(ex).b)} est mal tourné : ${txt(meta(ex).b)} ${relText(meta(ex).rel)} ${txt(meta(ex).b)} est vrai, la borne est incluse. Tourne le crochet vers ${txt(meta(ex).b)}.`
      : `Le crochet de ${txt(meta(ex).b)} est mal tourné : ${txt(meta(ex).b)} ${relText(meta(ex).rel)} ${txt(meta(ex).b)} est faux, la borne est exclue. Tourne le crochet à l’opposé de ${txt(meta(ex).b)}.`,
  'crochet-infini': (ex) =>
    `Le crochet de ${infinity(ex)} est mal tourné : ${infinity(ex)} n’est pas un nombre qu’on atteint, sa borne est exclue. Tourne-le à l’opposé de ${infinity(ex)}.`,
  borne: (ex) => `Les bornes ne sont pas les bonnes : pour ${inequalityText(ex)}, ce sont ${toLeft(ex) ? `−∞ et ${txt(meta(ex).b)}` : `${txt(meta(ex).b)} et +∞`}.`,
};

const trapOf = (form?: Partial<Form>) => (level: Level, rng: Rng): Exercise => generate(level, rng, form);
const errorOf = (id: string, family: ErrorDef['family'], rule: NonNullable<ErrorDef['rule']>, form?: Partial<Form>): ErrorDef => ({
  id,
  family,
  detect: () => false,
  explain: (ex) => explanation(MESSAGES[id]!(ex), resolution(ex)),
  trap: trapOf(form),
  wrongValues: () => [],
  rule,
});
const errors: ErrorDef[] = [
  errorOf('cote', 'ecriture', RULE_1),
  errorOf('ordre', 'calcul', RULE_1),
  errorOf('signe-borne', 'signe', RULE_1),
  errorOf('crochet', 'ecriture', RULE_2),
  errorOf('crochet-infini', 'ecriture', RULE_3),
];

const customQuestion: CourseDef['customQuestion'] = (_kind, ctx) => {
  const trap = errors.find((e) => e.id === ctx.trapErrorType);
  const form = ctx.index === undefined ? undefined : FORMS[ctx.index % FORMS.length];
  const ex = trap ? trap.trap(ctx.level, ctx.rng) : generate(ctx.level, ctx.rng, form);
  return intervalleQuestion(ex, meta(ex).rel, meta(ex).b);
};

/** Le message du cours à la place de celui du moteur (qui parle de borne « comprise » et de crochet « ouvert »). */
function feedbackText(q: Question, o: Outcome): string | null {
  if (o.correct || o.unfinished || q.kind !== 'intervalle') return null;
  const message = MESSAGES[o.errorType ?? ''];
  return message ? message(q.ex) : null;
}

// ——— Leçon ———
// Écran 2 (règle 1) sans droite coloriée : elle dessine des crochets, pas encore expliqués à ce moment-là.
/** Scène : des lignes de texte, et la droite graduée avec les solutions de x rel b coloriées. */
const ivScene = (rel: Strict, b: number, ...lines: (string | SceneToken)[][]): Scene => ({
  ...linesScene(...lines),
  interval: { intervals: [intervalOfRelation(rel, rat(b))] },
});

const REGLE1 = '**Les bornes s’écrivent de la plus petite à la plus grande. Sans fin vers la gauche, la borne est −∞ ; sans fin vers la droite, +∞.**';
const REGLE2 = '**Borne incluse (≤ ou ≥) : le crochet est tourné vers elle. Borne exclue (< ou >) : le crochet est tourné à l’opposé.**';
const REGLE3 = '**Contre −∞ ou +∞, la borne est toujours exclue : son crochet est tourné à l’opposé.**';

const guess1 = choix(
  mk(1, '<', 3),
  'Peut-on écrire toutes les solutions de x < 3, l’une après l’autre ?',
  options3(
    ['Oui, il y en a trois : 2, 1 et 0', 'Il y en a d’autres : −1, −10 ou 1,5 marchent aussi. La liste ne s’arrête jamais.'],
    ['Non, la liste ne s’arrête jamais', 'Exactement : après −10 vient −11, puis −12… Il faudra les résumer par leurs deux bouts.'],
    ['Oui, avec un très grand tableau', 'Aucun tableau n’est assez grand : après chaque solution, il en reste une plus petite.'],
  ),
  1,
  'x < 3',
);

const bornes: EtapeStep[] = [
  step(
    'Un **intervalle** résume toutes les solutions par ses deux bouts, appelés **bornes**. Dans x < 3, les solutions s’arrêtent au 3 : c’est une borne, avec son signe.',
    { scene: linesScene(['x < ', hl('3')]) },
  ),
  step('Les nombres plus petits que 3 vont vers la gauche et ne s’arrêtent jamais : ce bout s’écrit **−∞**, qui se lit « moins l’infini ».', {
    scene: linesScene(['x < 3']),
    after: linesScene(['x < 3'], ['solutions : 2 ; 1 ; 0 ; ', hl('−1 ; −2 ; −3 …')]),
    action: trouOf(
      'Les nombres plus petits que 3 vont vers la [ ? ] et ne s’arrêtent jamais : ce bout s’écrit −∞, qui se lit « moins l’infini ».',
      ['gauche', 'droite'],
      0,
      { 1: 'Les nombres plus petits que 3 sont 2, 1, 0, −1… : sur la droite graduée, ils sont à gauche du 3.' },
    ),
  }),
  step(undefined, {
    scene: linesScene(['x < 3 : ', hl('−∞ , 3')], ['x > 3 : ', hl('3 , +∞')]),
    rule: { n: 1, text: REGLE1 },
  }),
];

const crochets: EtapeStep[] = [
  step('Dans x ≥ 5, le 5 est une solution : 5 ≥ 5 est vrai. On dit alors que la borne 5 est **incluse**.', {
    scene: ivScene('>=', 5, ['x ≥ 5']),
    after: ivScene('>=', 5, ['x ≥ 5'], [hl('5 ≥ 5'), ' est vrai']),
    action: trouOf('Dans x ≥ 5, le 5 est une solution : 5 ≥ 5 est [ ? ]. On dit alors que la borne 5 est incluse.', ['vrai', 'faux'], 0, {
      1: '5 est égal à 5 : 5 ≥ 5 est vrai, donc 5 est une solution.',
    }),
  }),
  step('Contre chaque borne, on met un **crochet**. Celui d’une borne incluse est tourné **vers** elle : [5 si elle est à gauche, 5] si elle est à droite.', {
    scene: ivScene('>=', 5, ['x ≥ 5'], ['S = ', hl('[5'), ' , …']),
  }),
  step('Dans x > 5, le 5 n’est pas une solution : 5 > 5 est faux. La borne est **exclue**, son crochet est tourné à l’**opposé** : ]5 à gauche, 5[ à droite.', {
    scene: ivScene('>', 5, ['x > 5'], ['S = ', hl(']5'), ' , …']),
  }),
  step(undefined, {
    scene: linesScene(['x ≥ 5 : ', hl('[5')], ['x > 5 : ', hl(']5')]),
    rule: { n: 2, text: REGLE2 },
  }),
];

const infini: EtapeStep[] = [
  step('Dans x ≤ 8, la borne 8 est incluse : son crochet est tourné vers elle, 8]. De l’autre côté, il reste −∞.', {
    scene: ivScene('<=', 8, ['x ≤ 8'], ['S = −∞ , ', hl('8]')]),
  }),
  step('Le bout −∞ n’est pas un nombre qu’on atteint un jour. Sa borne est donc exclue, et son crochet est tourné à l’opposé.', {
    scene: ivScene('<=', 8, ['x ≤ 8'], ['S = −∞ , 8]']),
    after: ivScene('<=', 8, ['x ≤ 8'], ['S = ', hl(']−∞'), ' , 8]']),
    action: trouOf(
      'Le bout −∞ n’est pas un nombre qu’on atteint un jour. Sa borne est donc [ ? ], et son crochet est tourné à l’opposé.',
      ['incluse', 'exclue'],
      1,
      { 0: 'Incluse voudrait dire que −∞ est une solution. Or aucun nombre n’est −∞ : cette borne est exclue.' },
    ),
  }),
  step(undefined, {
    scene: linesScene(['x ≤ 8 : ', hl(']−∞ , 8]')], ['x ≥ 5 : ', hl('[5 , +∞[')]),
    rule: { n: 3, text: REGLE3 },
  }),
];

const exGuide = mk(1, '<=', -4); // x ≤ −4 : ]−∞ , −4]

const parts: LessonPart[] = [
  texted(decouverte(guess1), {
    title: 'Beaucoup de solutions',
    intro: ['Les solutions de x < 3 sont 2, 1, 0, −1, et aussi 1,5 ou −10.', 'Comment les écrire toutes, sans remplir la page ?'],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(RULE_1.label, bornes),
  lecon(
    small(mk(1, '>', -2), 'x > -2', 'Quelles sont les bornes de x > −2, écrites de la plus petite à la plus grande ?', [
      ['−∞ , −2', 'Les nombres plus grands que −2 vont vers la droite : le bout sans fin est +∞, pas −∞.'],
      ['2 , +∞', 'La borne est −2, le nombre de l’inégalité avec son signe, pas 2.'],
      ['−2 , +∞', 'Oui : −2 est la plus petite borne, et les nombres plus grands que −2 vont vers +∞.'],
    ], 2),
  ),
  texted(
    decouverte(
      choix(
        mk(1, '>=', 4),
        'Le nombre 4 est-il solution de x ≥ 4 ? Et de x > 4 ?',
        options3(
          ['Oui pour x ≥ 4, non pour x > 4', 'Oui : 4 ≥ 4 est vrai, car 4 est égal à 4. Mais 4 > 4 est faux : 4 n’est pas plus grand que lui-même.'],
          ['Oui pour les deux', '4 > 4 est faux : 4 n’est pas plus grand que lui-même. Seul ≥ accepte l’égalité.'],
          ['Non pour les deux', '4 ≥ 4 est vrai : le signe ≥ accepte l’égalité, donc 4 est une solution de x ≥ 4.'],
        ),
        0,
        `x ${relationLatex('>=')} 4 \\qquad x > 4`,
      ),
    ),
    {
      title: 'Le 4 est-il solution ?',
      intro: ['Les bornes sont rangées. Reste à savoir si chaque borne fait partie des solutions.'],
      mention: NOT_COUNTED_GUESS,
    },
  ),
  etapes(RULE_2.label, crochets),
  lecon(
    small(mk(1, '<', 6), 'x < 6', 'Dans x < 6, quel crochet met-on contre le 6 ?', [
      ['6 ]', 'Le 6 est exclu : 6 < 6 est faux. Le crochet de 6 se tourne à l’opposé de lui, vers la droite : 6 [.'],
      ['6 [', 'Oui : 6 < 6 est faux, la borne 6 est exclue. Le crochet s’éloigne du 6.'],
    ], 1),
  ),
  etapes(RULE_3.label, infini),
  texted(exemple({ ...intervalleQuestion(exGuide, '<=', -4), guided: true }), {
    title: 'On le fait ensemble',
    subtitle: 'Écris S pour x ≤ −4. À chaque étape, une aide te dit quoi faire.',
  }),
  annonceFin(),
];

export const inequationsIntervallesV5: CourseDef = {
  id: ID,
  moduleId: 'essais',
  order: 7,
  title: 'Écrire un ensemble de solutions en intervalle (version 5)',
  shortTitle: 'Intervalles v5',
  rule: RULE,
  parts,
  lessonLength: parts.findIndex((p) => p.type === 'question' && p.activity === 'exemple'),
  unePhrase: true,
  endExercises: { count: 5, kind: 'saisie', mix: ['intervalle', 'intervalle', 'intervalle', 'intervalle', 'intervalle'] },
  formats: ['intervalle', 'intervalle', 'intervalle'],
  generate: (level, rng) => generate(level, rng),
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
      'Les bornes de la plus petite à la plus grande : −∞ à gauche, +∞ à droite.',
      'Borne incluse (≤ ou ≥) : crochet tourné vers elle. Borne exclue (< ou >) : à l’opposé.',
      'Contre −∞ ou +∞, la borne est toujours exclue.',
    ],
    examples: ['x < 3 ; S = ]−∞ , 3[', 'x ≥ 5 ; S = [5 , +∞['],
    mistake: { wrong: 'x < 3 écrit ]−∞ , 3]', why: 'Le 3 est **exclu** : 3 < 3 est faux. Le crochet de 3 se tourne à l’opposé : ]−∞ , 3[.' },
    tip: 'Demande-toi : « la borne est-elle une solution ? » Oui : crochet vers elle. Non : à l’opposé.',
  },
};
