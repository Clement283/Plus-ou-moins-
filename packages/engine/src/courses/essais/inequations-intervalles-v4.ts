// Cours 7 du module Équations et inéquations, version 4 (déroulé guidé) : accroche, 3 règles (les bornes, le crochet,
// l'infini), 2 petites questions, une comparaison utile (x > 7 contre x ≥ 7), un exemple guidé (l'écran des exercices
// avec l'aide affichée d'office) puis les 5 exercices « écrire S en intervalle ». Pas de série de pratique.
// Fiche : docs/modules/02-equations-inequations/inequations-intervalles/fiche.md (section « Fiche »)
// L'exercice garde la borne dans `expr` et `answer` ; le symbole et la borne sont dans `meta`.
import { num } from '../../math/expr';
import { relationLatex } from '../../math/equation';
import { intervalLatex, intervalOfRelation } from '../../math/intervalle';
import { rat } from '../../math/rational';
import type { Rng } from '../../rng';
import type { Outcome, Question } from '../../exercises/types';
import { intervalleQuestion, symbolText, type Strict } from '../../exercises/intervalle';
import type { CourseDef, ErrorDef, EtapeStep, Exercise, LessonPart, Level, Scene } from '../types';
import {
  NOT_COUNTED_GUESS, NOT_COUNTED_UNDERSTAND, SIGN_CLASSES, annonceFin, choix, decouverte, draw, etapes, exemple, explanation, hl, lecon,
  linesScene, makeExercise, options3, redraw, small, step, texted, toks, trouOf, txt,
} from '../calculs/shared';

const ID = 'inequations-intervalles-v4';
const RULE = 'Pour écrire les solutions de x < b en intervalle : bornes de la plus petite à la plus grande, crochet fermé si b est compris, ouvert sinon, toujours ouvert contre l’infini.';

// ——— Exercice : x rel b, S = intervalle ———
type Range = [number, number];
const B_RANGE: Record<Level, Range> = { 1: [1, 9], 2: [10, 30], 3: [10, 99] };
const RELS: Strict[] = ['<', '<=', '>', '>='];
const meta = (ex: Exercise): { rel: Strict; bound: number } => ex.meta as { rel: Strict; bound: number };
const mk = (level: Level, rel: Strict, bound: number): Exercise => ({ ...makeExercise(ID, level, num(bound)), meta: { rel, bound } });
function generate(level: Level, rng: Rng): Exercise {
  return redraw(
    () => {
      const rel = RELS[Math.floor(rng() * RELS.length)] as Strict;
      // niveau 1 : négative une fois sur trois ; niveaux 2 et 3 : les deux signes
      const negative = level === 1 ? rng() < 1 / 3 : rng() < 0.5;
      return mk(level, rel, draw(rng, B_RANGE[level]) * (negative ? -1 : 1));
    },
    (ex) => meta(ex).bound !== 0,
  );
}
const ineqLatex = (ex: Exercise): string => `x ${relationLatex(meta(ex).rel)} ${meta(ex).bound}`;
const setLatex = (ex: Exercise): string => `S = ${intervalLatex(intervalOfRelation(meta(ex).rel, rat(meta(ex).bound)))}`;
const resolution = (ex: Exercise): string[] => [ineqLatex(ex), setLatex(ex)];

// ——— Mots pour les messages ———
const lower = (ex: Exercise): boolean => meta(ex).rel === '<' || meta(ex).rel === '<=';
const included = (ex: Exercise): boolean => meta(ex).rel === '<=' || meta(ex).rel === '>=';
const sym = (ex: Exercise): string => symbolText(meta(ex).rel);
const B = (ex: Exercise): string => txt(meta(ex).bound);
const COMPARE: Record<Strict, string> = { '<': 'plus petit que', '<=': 'plus petit ou égal à', '>': 'plus grand que', '>=': 'plus grand ou égal à' };

// ——— Erreurs reconnues (les identifiants sont ceux du moteur de l'intervalle) ———
const RULE_1 = { n: 1, label: 'Les deux bornes', partIndex: 1 };
const RULE_2 = { n: 2, label: 'Fermer ou ouvrir le crochet', partIndex: 2 };
const RULE_3 = { n: 3, label: 'Contre l’infini', partIndex: 4 };

const TEXTS: Record<string, (ex: Exercise) => string> = {
  cote: (ex) =>
    `L’intervalle part du mauvais côté de ${B(ex)}. x ${sym(ex)} ${B(ex)} veut dire « ${COMPARE[meta(ex).rel]} ${B(ex)} » : les valeurs ${lower(ex) ? 'descendent, donc −∞ est à gauche' : 'montent, donc +∞ est à droite'}.`,
  ordre: (ex) => `Les bornes sont à l’envers : la plus petite va à gauche. Ici, ${lower(ex) ? `−∞ puis ${B(ex)}` : `${B(ex)} puis +∞`}.`,
  'signe-borne': (ex) => `Le signe de la borne est faux : dans x ${sym(ex)} ${B(ex)}, la borne est ${B(ex)}, pas ${txt(-meta(ex).bound)}.`,
  crochet: (ex) =>
    included(ex)
      ? `La borne ${B(ex)} est comprise (${sym(ex)}) : son crochet doit être fermé, tourné vers ${B(ex)}.`
      : `La borne ${B(ex)} est exclue (${sym(ex)}) : son crochet doit être ouvert, tourné à l’opposé de ${B(ex)}.`,
  'crochet-infini': () => 'Contre −∞ ou +∞, le crochet est toujours ouvert : on n’atteint jamais l’infini. Retourne le crochet qui touche l’infini.',
};
const OTHER = (ex: Exercise): string =>
  `Vérifie les deux bornes : l’une est le nombre de l’inégalité (ici ${B(ex)}), l’autre est ${lower(ex) ? '−∞' : '+∞'}, rangées de la plus petite à la plus grande.`;

const mkError = (id: string, family: ErrorDef['family'], rule: NonNullable<ErrorDef['rule']>): ErrorDef => ({
  id,
  family,
  // l'intervalle est jugé par le moteur de l'intervalle (math/intervalle.ts), pas par une valeur seule
  detect: () => false,
  explain: (ex) => explanation(TEXTS[id]!(ex), resolution(ex)),
  trap: (level, rng) => generate(level, rng),
  wrongValues: () => [],
  rule,
});
const errors: ErrorDef[] = [
  mkError('cote', 'ecriture', RULE_1),
  mkError('ordre', 'calcul', RULE_1),
  mkError('signe-borne', 'signe', RULE_1),
  mkError('crochet', 'ecriture', RULE_2),
  mkError('crochet-infini', 'ecriture', RULE_3),
];

const customQuestion: CourseDef['customQuestion'] = (_kind, ctx) => {
  const trap = errors.find((e) => e.id === ctx.trapErrorType);
  const ex = trap ? trap.trap(ctx.level, ctx.rng) : generate(ctx.level, ctx.rng);
  return intervalleQuestion(ex, meta(ex).rel, meta(ex).bound);
};

function feedbackText(q: Question, o: Outcome): string | null {
  if (o.correct || q.kind !== 'intervalle') return null;
  const text = o.errorType ? TEXTS[o.errorType] : undefined;
  return (text ?? OTHER)(q.ex);
}

// ——— Leçon ———
const REGLE1 = '**Plus petite borne à gauche. Valeurs qui descendent : −∞ à gauche. Valeurs qui montent : +∞ à droite.**';
const REGLE2 = '**Borne comprise (≤ ou ≥) : crochet fermé, tourné vers la borne. Borne exclue (< ou >) : crochet ouvert, tourné à l’opposé.**';
const REGLE3 = '**Contre −∞ ou +∞, le crochet est toujours ouvert.**';

/** Une scène de calculs avec l'intervalle colorié sous eux. */
const withInterval = (scene: Scene, rel: Strict, bound: number): Scene => ({ ...scene, interval: { intervals: [intervalOfRelation(rel, rat(bound))] } });

const guess = choix(
  mk(1, '<', 3),
  'Combien de nombres sont solutions de x < 3 ?',
  options3(
    ['Seulement 2', 'Il y a aussi 1, 0, −1, 1,5… Tous les nombres plus petits que 3 conviennent.'],
    ['Une infinité', 'Oui : 2, 1, 0, −1, 1,5, −100… Il y en a sans fin.'],
    ['Trois : 0, 1 et 2', 'On peut descendre bien plus bas : −1, −50, −1000… Aucun nombre plus petit que 3 ne manque.'],
  ),
  1,
  'x < 3',
);

const bornes: EtapeStep[] = [
  step('Les solutions de **x > 2** sont 2,5 ; 3 ; 10 ; 1000… sans fin. On les résume avec un **intervalle** : un morceau de la droite des nombres.', {
    scene: withInterval(linesScene(['x ', hl('> 2')]), '>', 2),
  }),
  step('Un intervalle commence à sa **borne** de gauche, ici 2 : on écrit toujours la plus petite borne à gauche. À droite, il ne s’arrête jamais : on écrit **+∞**, « plus l’infini ». Les crochets viennent à l’écran suivant.', {
    scene: withInterval(linesScene(['x > 2'], ['S = ]', hl('2'), ' , ', hl('+∞'), '[']), '>', 2),
  }),
  step('Pour **x < 3**, les valeurs descendent sans fin : la borne de gauche est −∞.', {
    scene: withInterval(linesScene(['x ', hl('< 3')], ['S = ] ? , 3[']), '<', 3),
    after: withInterval(linesScene(['x < 3'], ['S = ]', hl('−∞'), ' , 3[']), '<', 3),
    action: trouOf('Pour x < 3, les valeurs descendent sans fin : la borne de gauche est [ ? ].', ['−∞', '+∞'], 0, {
      1: '+∞ sert quand les valeurs montent. Ici elles descendent vers la gauche : il faut −∞.',
    }),
  }),
  step(undefined, { scene: withInterval(linesScene(['x < 3'], ['S = ]', hl('−∞ , 3'), '[']), '<', 3), rule: { n: 1, text: REGLE1 } }),
];

const crochet: EtapeStep[] = [
  step('Dans **x ≤ 5**, le nombre 5 est lui-même solution : 5 ≤ 5 est vrai. On dit que la borne 5 est **comprise**. Dans x < 5, 5 ne serait pas solution : la borne serait **exclue**.', {
    scene: withInterval(linesScene(['x ', hl('≤ 5')]), '<=', 5),
  }),
  step('Le crochet dit si la borne est comprise. Borne comprise : on **ferme** le crochet, ses bras se tournent vers le nombre : 5]. Borne exclue : on l’**ouvre**, ses bras s’en éloignent : 5[.', {
    scene: withInterval(linesScene(['x ≤ 5'], ['S = ]−∞ , 5', hl(']')]), '<=', 5),
  }),
  step('Dans **x < 5**, la borne 5 est exclue : son crochet est ouvert.', {
    scene: withInterval(linesScene(['x ', hl('< 5')], ['S = ]−∞ , 5 ?']), '<', 5),
    after: withInterval(linesScene(['x < 5'], ['S = ]−∞ , 5', hl('[')]), '<', 5),
    action: trouOf('Dans x < 5, la borne 5 est exclue : son crochet est [ ? ].', ['fermé', 'ouvert'], 1, {
      0: 'Un crochet fermé garderait 5 dans l’intervalle. Or 5 n’est pas solution de x < 5 : il faut l’ouvrir.',
    }),
  }),
  step(undefined, { scene: linesScene(['x ≤ 5   donne   ]−∞ , 5', hl(']')], ['x < 5   donne   ]−∞ , 5', hl('[')]), rule: { n: 2, text: REGLE2 } }),
];

const infini: EtapeStep[] = [
  step('Dans **x ≥ 4**, la borne 4 est comprise : crochet fermé. Mais +∞ n’est pas un nombre : on ne l’atteint jamais, il ne peut pas être solution.', {
    scene: withInterval(linesScene(['x ', hl('≥ 4')], ['S = [4 , ', hl('+∞'), ' ?']), '>=', 4),
  }),
  step('Un crochet fermé dirait que +∞ est solution. Contre +∞, le crochet est donc toujours ouvert.', {
    scene: withInterval(linesScene(['x ≥ 4'], ['S = [4 , ', hl('+∞'), ' ?']), '>=', 4),
    after: withInterval(linesScene(['x ≥ 4'], ['S = [4 , +∞', hl('[')]), '>=', 4),
    action: trouOf('Un crochet fermé dirait que +∞ est solution. Contre +∞, le crochet est donc toujours [ ? ].', ['ouvert', 'fermé'], 0, {
      1: 'Fermé voudrait dire que +∞ est solution, ce qui est impossible : on l’ouvre.',
    }),
  }),
  step(undefined, { scene: withInterval(linesScene(['x ≥ 4'], ['S = [4 , +∞', hl('[')]), '>=', 4), rule: { n: 3, text: REGLE3 } }),
];

const exGuide = mk(1, '<=', -4); // x ≤ −4 : ]−∞ , −4]

const parts: LessonPart[] = [
  texted(decouverte(guess), {
    title: 'Écrire toutes les solutions',
    intro: ['x < 3 a beaucoup de solutions : 2, 1, 0, −1, 1,5…', 'Ici, tu apprends à les écrire en quelques signes.'],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(RULE_1.label, bornes),
  etapes(RULE_2.label, crochet),
  lecon(
    small(mk(1, '>=', -2), `x ${relationLatex('>=')} -2`, 'Quel intervalle donne les solutions de x ≥ −2 ?', [
      [']−∞ , −2]', 'Ce sont les valeurs plus petites que −2. Avec ≥, les valeurs sont plus grandes : elles montent vers +∞.'],
      [']−2 , +∞[', 'Les valeurs montent, c’est bien : +∞ à droite. Mais −2 est compris (≥), donc son crochet est fermé.'],
      ['[−2 , +∞[', 'Oui : −2 est compris (≥), son crochet est fermé ; les valeurs montent, donc +∞ à droite.'],
    ], 2),
  ),
  etapes(RULE_3.label, infini),
  texted(
    decouverte(
      choix(
        mk(1, '>=', 7),
        'Dans quel cas le crochet de 7 est-il fermé ?',
        options3(
          ['B : x ≥ 7', 'Oui : avec ≥, 7 est solution, donc compris : crochet fermé.'],
          ['A : x > 7', 'Avec >, 7 n’est pas solution : il est exclu, son crochet est ouvert.'],
          ['Les deux', 'Seul le symbole décide : > exclut 7, ≥ le garde.'],
        ),
        0,
      ),
    ),
    {
      title: 'Comparer deux cas',
      intro: ['Regarde le symbole : > ou ≥.'],
      mention: NOT_COUNTED_UNDERSTAND,
      compare: {
        a: { label: 'Cas A', latex: `x ${relationLatex('>')} 7` },
        b: { label: 'Cas B', latex: `x ${relationLatex('>=')} 7` },
        note: '',
        inPlace: true,
        highlight: { a: toks('x ', hl('> 7')), b: toks('x ', hl('≥ 7')) },
        after: ['Dans A, 7 est exclu : ]7 , +∞[, crochet ouvert.', 'Dans B, 7 est compris : [7 , +∞[, crochet fermé.'],
      },
    },
  ),
  lecon(
    small(mk(1, '<=', 6), `x ${relationLatex('<=')} 6`, 'Quel intervalle donne les solutions de x ≤ 6 ?', [
      ['[6 , +∞[', 'Ce sont les valeurs plus grandes que 6. Avec ≤, les valeurs descendent : −∞ est à gauche.'],
      [']−∞ , 6]', 'Oui : les valeurs descendent, donc −∞ à gauche, crochet ouvert ; 6 est compris, son crochet est fermé.'],
      ['[−∞ , 6]', 'Contre −∞, le crochet est toujours ouvert : on n’atteint jamais l’infini.'],
    ], 1),
  ),
  texted(exemple({ ...intervalleQuestion(exGuide, '<=', -4), guided: true }), {
    title: 'On le fait ensemble',
    subtitle: 'Écris l’ensemble des solutions de x ≤ −4. À chaque pas, une aide te dit quoi faire.',
  }),
  annonceFin(),
];

export const inequationsIntervallesV4: CourseDef = {
  id: ID,
  moduleId: 'essais',
  order: 7,
  title: 'Écrire un ensemble de solutions en intervalle (version 4)',
  shortTitle: 'Intervalles v4',
  rule: RULE,
  parts,
  // pas de série de pratique : la pastille s'arrête avant l'exemple guidé
  lessonLength: parts.findIndex((p) => p.type === 'question' && p.activity === 'exemple'),
  unePhrase: true,
  // l'élève écrit S en intervalle (crochets, bornes) ; 3 formats pour que la révision garde 3 questions de ce type
  endExercises: { count: 5, kind: 'saisie', mix: ['intervalle', 'intervalle', 'intervalle', 'intervalle', 'intervalle'] },
  formats: ['intervalle', 'intervalle', 'intervalle'],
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
      'Les bornes vont de la plus petite à la plus grande : −∞ à gauche si les valeurs descendent, +∞ à droite si elles montent.',
      'Borne comprise (≤ ou ≥) : crochet fermé, tourné vers la borne. Borne exclue (< ou >) : crochet ouvert.',
      'Contre −∞ ou +∞, le crochet est toujours ouvert.',
    ],
    examples: ['x < 3 : S = ]−∞ , 3[', 'x ≥ 4 : S = [4 , +∞['],
    mistake: { wrong: 'x ≤ 3 écrit S = [−∞ , 3]', why: 'Contre l’infini, le crochet est toujours **ouvert** : on n’atteint jamais l’infini. Il faut ]−∞ , 3].' },
    tip: 'Demande-toi : « la borne est-elle solution ? » Oui : crochet fermé. Non : crochet ouvert.',
  },
};
