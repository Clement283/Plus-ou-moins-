// Cours 7 du module Équations et inéquations, version 6 (déroulé guidé, écrit avec le skill plus-ou-moins-ecrire-un-cours) :
// une accroche, 3 règles (les deux bornes ; borne incluse ou exclue ; le crochet de l'infini), 2 petites questions,
// 2 questions pour deviner avant une règle (pas d'écran « comparer » : les écrans de la règle montrent déjà les deux cas),
// un exemple guidé (x ≤ −4) puis 5 exercices « intervalle ». Pas de série de pratique.
// L'exercice garde la borne dans `expr` et `answer` ; le symbole et la borne sont dans `meta` ({ rel, b }).
import { num } from '../../math/expr';
import { type Relation, relationLatex } from '../../math/equation';
import { type Interval, intervalLatex, intervalOfRelation } from '../../math/intervalle';
import { rat } from '../../math/rational';
import { type Rng, pick } from '../../rng';
import type { Outcome, Question } from '../../exercises/types';
import { boundValueText, intervalleQuestion, symbolText } from '../../exercises/intervalle';
import type { CourseDef, ErrorDef, EtapeStep, Exercise, LessonPart, Level, Scene, SceneToken } from '../types';
import {
  NOT_COUNTED_GUESS, annonceFin, choix, decouverte, draw, etapes, exemple, explanation, hl, lecon, linesScene, makeExercise, oneScene, options3,
  small, step, texted, trouOf,
} from '../calculs/shared';

const ID = 'inequations-intervalles-v6';
const RULE =
  'Pour écrire les solutions d’une inéquation en intervalle : la plus petite borne à gauche, un crochet tourné vers une borne incluse, à l’opposé d’une borne exclue et de ∞.';

// ——— Exercice : x rel b, à écrire en intervalle ———
type Strict = Exclude<Relation, '='>;
const RELS: Strict[] = ['<', '<=', '>', '>='];
const B_RANGE: Record<Level, [number, number]> = { 1: [1, 9], 2: [10, 30], 3: [10, 99] };
const meta = (ex: Exercise): { rel: Strict; b: number } => ex.meta as { rel: Strict; b: number };
const mk = (level: Level, rel: Strict, b: number): Exercise => ({ ...makeExercise(ID, level, num(b)), meta: { rel, b } });
/** Niveau 1 : une borne négative sur trois ; niveaux 2 et 3 : les deux signes. */
const drawBound = (level: Level, rng: Rng, negative?: boolean): number =>
  draw(rng, B_RANGE[level]) * ((negative ?? (level === 1 ? rng() < 1 / 3 : rng() < 0.5)) ? -1 : 1);
function generate(level: Level, rng: Rng): Exercise {
  return mk(level, pick(rng, RELS), drawBound(level, rng));
}
/** Les exercices de fin tournent : ≥ puis <, puis ≤ et > avec une borne négative, le dernier au hasard (les 4 symboles, les 2 côtés de ∞). */
const FIN: { rel: Strict; negative: boolean }[] = [
  { rel: '>=', negative: false },
  { rel: '<', negative: false },
  { rel: '<=', negative: true },
  { rel: '>', negative: true },
];
const forIndex = (index: number | undefined, level: Level, rng: Rng): Exercise => {
  const f = index !== undefined && level === 1 ? FIN[index] : undefined;
  return f ? mk(level, f.rel, drawBound(level, rng, f.negative)) : generate(level, rng);
};

const interval = (ex: Exercise): Interval => intervalOfRelation(meta(ex).rel, rat(meta(ex).b));
function resolution(ex: Exercise): string[] {
  const { rel, b } = meta(ex);
  return [`x ${relationLatex(rel)} ${b}`, `S = ${intervalLatex(interval(ex))}`];
}

// ——— Écritures pour les messages ———
const isLeft = (rel: Strict): boolean => rel === '>' || rel === '>='; // la borne est à gauche, ∞ à droite
const isIncl = (rel: Strict): boolean => rel === '<=' || rel === '>=';
const MINUS = (n: number): string => boundValueText(rat(n));
/** La borne et son crochet, comme 6 dans [6 ou 4 dans 4[. */
const bracketed = (rel: Strict, b: number): string => {
  const t = MINUS(b);
  return isLeft(rel) ? `${isIncl(rel) ? '[' : ']'}${t}` : `${t}${isIncl(rel) ? ']' : '['}`;
};
/** Les deux bornes sans crochets : −∞ , 3 ou −2 , +∞. */
const orderText = (rel: Strict, b: number): string => (isLeft(rel) ? `${MINUS(b)} , +∞` : `−∞ , ${MINUS(b)}`);

// ——— Erreurs reconnues (les ids sont ceux du moteur de la question intervalle) ———
const RULE_1 = { n: 1, label: 'Les deux bornes', partIndex: 1 };
const RULE_2 = { n: 2, label: 'Borne incluse ou exclue', partIndex: 4 };
const RULE_3 = { n: 3, label: 'Le crochet de l’infini', partIndex: 6 };
const drawTrap = (id: string, level: Level, rng: Rng): Exercise => mk(level, pick(rng, RELS), drawBound(level, rng, id === 'signe-borne' ? true : undefined));
const errorDef = (id: string, family: ErrorDef['family'], rule: NonNullable<ErrorDef['rule']>, text: string): ErrorDef => ({
  id,
  family,
  detect: () => false,
  explain: (ex) => explanation(text, resolution(ex)),
  trap: (level, rng) => drawTrap(id, level, rng),
  wrongValues: () => [],
  rule,
});
const errors: ErrorDef[] = [
  errorDef('cote', 'ecriture', RULE_1, 'Les nombres plus petits vont vers la gauche, les plus grands vers la droite : l’infini s’écrit de ce côté.'),
  errorDef('ordre', 'calcul', RULE_1, 'La plus petite borne s’écrit à gauche, la plus grande à droite.'),
  errorDef('signe-borne', 'signe', RULE_1, 'La borne garde son signe : dans x > −2, la borne est −2.'),
  errorDef('crochet', 'ecriture', RULE_2, 'Borne incluse : crochet tourné vers elle ; borne exclue : crochet tourné à l’opposé.'),
  errorDef('crochet-infini', 'ecriture', RULE_3, 'Contre ∞, le crochet est toujours tourné à l’opposé : ∞ n’est jamais une solution.'),
];

const customQuestion: CourseDef['customQuestion'] = (_kind, ctx) => {
  const trap = errors.find((e) => e.id === ctx.trapErrorType);
  const ex = trap ? trap.trap(ctx.level, ctx.rng) : forIndex(ctx.index, ctx.level, ctx.rng);
  return intervalleQuestion(ex, meta(ex).rel, meta(ex).b);
};

/** Un message par erreur reconnue : il nomme ce qui est faux et montre l'écriture juste. */
function feedbackText(q: Question, o: Outcome): string | null {
  if (q.kind !== 'intervalle' || o.correct || o.unfinished) return null;
  const { rel, b } = meta(q.ex);
  const sym = `x ${symbolText(rel)} ${MINUS(b)}`;
  const inf = isLeft(rel) ? '+∞' : '−∞';
  switch (o.errorType) {
    case 'crochet': {
      const w = bracketed(rel, b);
      return isIncl(rel)
        ? `Avec ${symbolText(rel)}, ${MINUS(b)} est une solution : sa borne est incluse, son crochet est tourné vers elle, comme dans ${w}.`
        : `Avec ${symbolText(rel)}, ${MINUS(b)} n’est pas une solution : sa borne est exclue, son crochet est tourné à l’opposé, comme dans ${w}.`;
    }
    case 'crochet-infini':
      if (/\[\s*[−-]∞/.test(o.given)) return 'Le crochet de −∞ est mal tourné : −∞ n’est jamais une solution, il faut ]−∞ et non [−∞.';
      if (/∞\s*\]/.test(o.given)) return 'Le crochet de +∞ est mal tourné : +∞ n’est jamais une solution, il faut +∞[ et non +∞].';
      return 'Le crochet d’un ∞ est toujours tourné à l’opposé : ]−∞ ou +∞[.';
    case 'cote':
      return `Les nombres de ${sym} vont vers la ${isLeft(rel) ? 'droite' : 'gauche'} : l’infini est ${inf}, écrit ${isLeft(rel) ? 'après' : 'avant'} ${MINUS(b)} (${orderText(rel, b)}).`;
    case 'ordre':
      return `La plus petite borne s’écrit à gauche, la plus grande à droite : ici ${orderText(rel, b)}.`;
    case 'signe-borne':
      return `La borne garde son signe : dans ${sym}, c’est ${MINUS(b)}, pas ${MINUS(-b)}.`;
    case 'borne':
      return o.given.includes('…')
        ? 'Remplis les deux cases des bornes, puis valide.'
        : `Une borne doit être ${MINUS(b)}, le nombre de ${sym}. L’autre borne est ${inf}.`;
    default:
      return null;
  }
}

// ——— Leçon ———
const REGLE1 = '**La plus petite borne s’écrit à gauche, la plus grande à droite, chacune avec son signe.**';
const REGLE2 = '**Borne incluse : crochet tourné vers elle. Borne exclue : crochet tourné à l’opposé.**';
const REGLE3 = '**Contre ∞, le crochet est toujours tourné à l’opposé : ∞ n’est jamais une solution.**';

type Line = (string | SceneToken)[];
/** Lignes de calcul et, dessous, la droite avec les solutions de x rel b coloriées. */
const withLine = (lines: Line[], rel: Strict, b: number): Scene => ({
  ...linesScene(...lines),
  interval: { intervals: [intervalOfRelation(rel, rat(b))] },
});

const guess1 = choix(
  mk(1, '<', 3),
  'Combien y a-t-il de nombres plus petits que 3 ?',
  options3(
    ['Quatre', 'Il y en a bien plus : 1,5 ou −100 sont aussi plus petits que 3.'],
    ['Cent', 'Même cent ne suffit pas : entre 2 et 3, il y a déjà 2,5 ; 2,9 ; 2,99… et on peut continuer.'],
    ['Une infinité', 'Oui : 2 ; 1,5 ; 0 ; −100… on n’arrive jamais au bout. On ne peut donc pas les écrire tous.'],
  ),
  2,
  'x < 3',
);

const guess2 = choix(
  mk(1, '<=', 3),
  'Dans quelle inégalité le nombre 3 est-il une solution ?',
  options3(
    ['Dans x ≤ 3 seulement', 'Oui : x ≤ 3 accepte 3 lui-même (« ou égal »). x < 3 accepte tout ce qui est plus petit que 3, mais pas 3.'],
    ['Dans x < 3 seulement', 'C’est l’inverse : 3 n’est pas plus petit que 3, donc x < 3 le refuse. Avec ≤, 3 est accepté.'],
    ['Dans les deux', 'Dans x < 3, le 3 est refusé : il n’est pas plus petit que lui-même. Seul x ≤ 3 l’accepte.'],
  ),
  0,
  'x < 3 \\quad \\text{et} \\quad x \\leq 3',
);

const guess3 = choix(
  mk(1, '<', 3),
  'Dans x < 3, existe-t-il une solution plus petite que toutes les autres ?',
  options3(
    ['Oui, −100', '−101 est plus petit que −100 et convient aussi : −100 n’est pas la plus petite.'],
    ['Non, on en trouve toujours une plus petite', 'Oui : après −100 vient −101, puis −1 000, et ainsi de suite. Il n’y a pas de dernière solution à gauche.'],
    ['Oui, −1 000 000', '−1 000 001 est encore plus petit et convient aussi : il n’y a pas de plus petite solution.'],
  ),
  1,
  'x < 3',
);

/** Une flèche sur la droite : les nombres qui continuent sans s'arrêter (aucun crochet : ils ne sont pas encore expliqués). */
const ray = (calc: Line, from: number, to: number, start: number, by: number): Scene => ({
  ...oneScene(...calc),
  layout: 'line',
  line: { from, to, jumps: [{ from: start, by, label: ' ' }], tone: 'neutral' },
});

const bornes: EtapeStep[] = [
  step('Sur la droite, les solutions de x < 3 sont tous les nombres à gauche de 3 : la flèche part de 3 et continue sans jamais s’arrêter. Le nombre 3 lui-même n’est pas une solution.', {
    scene: ray(['x < 3'], -5, 5, 3, -8),
  }),
  step('Un intervalle se donne par ses deux **bornes**, ses deux bouts : ici 3 et −∞, qui se lit « moins l’infini ». Vers la droite, le bout sans fin s’écrit +∞.', {
    scene: ray(['bornes : ', hl('−∞'), ' et ', hl('3')], -5, 5, 3, -8),
  }),
  step('Dans x > 5 (plus grand que 5), les nombres continuent vers la droite.', {
    scene: linesScene(['x > 5']),
    after: ray(['x > 5 : bornes ', hl('5'), ' et ', hl('+∞')], 0, 10, 5, 5),
    action: trouOf('Dans x > 5 (plus grand que 5), les nombres continuent vers la [ ? ].', ['droite', 'gauche'], 0, {
      1: 'Les nombres plus grands que 5 (6, 7, 8…) sont à droite de 5 : le bout sans fin est +∞.',
    }),
  }),
  step(undefined, { scene: linesScene(['x < 3 : −∞ , 3'], ['x > −2 : ', hl('−2'), ' , +∞']), rule: { n: 1, text: REGLE1 } }),
];

const incluse: EtapeStep[] = [
  step('Dans x ≥ 6, le signe ≥ veut dire « plus grand ou égal » : 6 est une solution. La borne 6 est **incluse** : son rond est plein et son **crochet**, [6, est tourné vers elle.', {
    scene: withLine([['x ≥ 6']], '>=', 6),
  }),
  step('Dans x < 4, le nombre 4 n’est pas une solution. La borne 4 est **exclue** : son rond est vide et son crochet, 4[, est tourné à l’opposé.', {
    scene: withLine([['x < 4']], '<', 4),
  }),
  step('Dans x > 8, le signe > veut dire « plus grand que ».', {
    scene: linesScene(['x > 8']),
    after: withLine([['x > 8'], ['crochet de ', hl('8')]], '>', 8),
    action: trouOf('Dans x > 8, le crochet de la borne 8 est tourné [ ? ].', ['vers 8', 'à l’opposé de 8'], 1, {
      0: 'Dans x > 8, le nombre 8 n’est pas plus grand que 8 : ce n’est pas une solution. Sa borne est exclue, son crochet est tourné à l’opposé, ]8.',
    }),
  }),
  step(undefined, { scene: linesScene(['x ≥ 6 : [6'], ['x > 8 : ', hl(']8')]), rule: { n: 2, text: REGLE2 } }),
];

const infini: EtapeStep[] = [
  step('−∞ n’est pas un nombre : aucun nombre ne l’atteint, ce n’est jamais une solution. Sa borne est exclue, son crochet est tourné à l’opposé : ]−∞.', {
    scene: linesScene(['x < 3'], ['S = ', hl(']−∞'), ' , 3[']),
  }),
  step('Dans x ≥ 6, la borne +∞ s’écrit après 6.', {
    scene: linesScene(['x ≥ 6']),
    after: linesScene(['x ≥ 6'], ['S = [6 , ', hl('+∞[')]),
    action: trouOf('Dans x ≥ 6, le crochet de +∞ est tourné [ ? ].', ['à l’opposé de +∞', 'vers +∞'], 0, {
      1: '+∞ n’est jamais une solution : son crochet est tourné à l’opposé, comme dans +∞[.',
    }),
  }),
  step(undefined, { scene: linesScene(['x < 3 : S = ', hl(']−∞'), ' , 3['], ['x ≥ 6 : S = [6 , ', hl('+∞[')]), rule: { n: 3, text: REGLE3 } }),
];

const exGuide = mk(1, '<=', -4);
const guidedQuestion: Question = { ...intervalleQuestion(exGuide, '<=', -4), guided: true };

const parts: LessonPart[] = [
  texted(decouverte(guess1), {
    title: 'Écrire toutes les solutions',
    intro: [
      'Dans x < 3, le signe < veut dire « plus petit que » : 2 et −1 conviennent, 3 non.',
      'L’ensemble de toutes les solutions se note S, et s’écrit avec un **intervalle**.',
    ],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(RULE_1.label, bornes),
  lecon(
    small(mk(1, '>', -2), 'x > -2', 'Quelles sont les deux bornes des solutions de x > −2 ?', [
      ['−2 et +∞', 'Oui : les nombres plus grands que −2 vont vers la droite, sans bout. La borne garde son signe : −2.'],
      ['2 et +∞', 'La borne garde son signe : dans x > −2, c’est −2, pas 2.'],
      ['−∞ et −2', 'Les nombres plus grands que −2 vont vers la droite : le bout sans fin est +∞, écrit après −2.'],
    ], 0),
  ),
  texted(decouverte(guess2), {
    title: 'Le nombre 3 est-il une solution ?',
    intro: ['Le signe ≤ veut dire « plus petit ou égal » : x ≤ 5 accepte 4, et aussi 5.', 'À toi de regarder le 3 dans ces deux inégalités.'],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(RULE_2.label, incluse),
  texted(decouverte(guess3), {
    title: 'Une plus petite solution ?',
    intro: ['Regarde les nombres plus petits que 3 : 2, 1, 0, −1…', 'Y en a-t-il un qui soit le plus petit de tous ?'],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(RULE_3.label, infini),
  lecon(
    small(mk(1, '<=', 7), 'x \\leq 7', 'Quel est l’intervalle des solutions de x ≤ 7 ?', [
      [']−∞ , 7[', 'Avec ≤, 7 est une solution : la borne est incluse, son crochet est tourné vers elle, comme dans 7].'],
      [']−∞ , 7]', 'Oui : 7 est incluse, son crochet est tourné vers lui ; −∞ est toujours exclu.'],
      ['[−∞ , 7]', '−∞ n’est pas un nombre : son crochet est tourné à l’opposé, comme dans ]−∞.'],
    ], 1),
  ),
  texted(exemple(guidedQuestion), {
    title: 'On le fait ensemble',
    subtitle: 'Écris les solutions de x ≤ −4 en intervalle. Une aide t’accompagne à chaque pas.',
  }),
  annonceFin(),
];

export const inequationsIntervallesV6: CourseDef = {
  id: ID,
  moduleId: 'essais',
  order: 7,
  title: 'Écrire un ensemble de solutions en intervalle (version 6)',
  shortTitle: 'Intervalles v6',
  rule: RULE,
  parts,
  // pas de série de pratique : la pastille s'arrête avant l'exemple guidé
  lessonLength: parts.findIndex((p) => p.type === 'question' && p.activity === 'exemple'),
  unePhrase: true,
  // « intervalle » : l'élève écrit S en entier (crochets, bornes, ±∞) ; 3 formats pour que la révision garde 3 questions
  endExercises: { count: 5, kind: 'saisie', mix: ['intervalle', 'intervalle', 'intervalle', 'intervalle', 'intervalle'] },
  formats: ['intervalle', 'intervalle', 'intervalle'],
  generate,
  errors,
  generalExplanation: (ex) => explanation(RULE, resolution(ex)),
  resolution,
  classes: [
    { id: 'positif', label: 'Borne positive', of: (ex) => (ex.answer.n > 0 ? 'positif' : 'negatif') },
    { id: 'negatif', label: 'Borne négative', of: (ex) => (ex.answer.n > 0 ? 'positif' : 'negatif') },
  ],
  expectInteger: true,
  customQuestion,
  feedbackText,
  memo: {
    rule: RULE,
    ruleBullets: [
      'La plus petite borne s’écrit à gauche, avec son signe ; ∞ est du côté où vont les nombres.',
      'Borne incluse (≤ ou ≥) : crochet tourné vers elle. Borne exclue (< ou >) : tourné à l’opposé.',
      'Contre ∞, le crochet est toujours tourné à l’opposé.',
    ],
    examples: ['x < 3 : S = ]−∞ , 3[', 'x ≥ 6 : S = [6 , +∞['],
    mistake: { wrong: 'x ≥ 6 écrit [6 , +∞]', why: '+∞ n’est jamais une solution : son crochet est tourné à l’opposé, comme dans [6 , +∞[.' },
    tip: 'Pour chaque borne : est-ce une solution ? Oui : crochet tourné vers elle. Non, ou ∞ : tourné à l’opposé.',
  },
};
