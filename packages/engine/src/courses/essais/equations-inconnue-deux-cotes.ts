// Cours 5 du module Équations et inéquations — « Résoudre ax + b = cx + d » (déroulé guidé, 2026-11-26) :
// découverte, 3 règles (retirer le x de droite, compter les x, finir comme avant), une comparaison utile,
// 2 petites questions, un exemple guidé (l'écran « À toi de résoudre » avec l'aide d'office), puis 5 résolutions écrites.
// Fiche : docs/modules/02-equations-inequations/equations-inconnue-deux-cotes/fiche.md
// L'exercice garde le calcul qui donne x, (d − b) ÷ (a − c), dans `expr` ; l'équation est dans `meta` (a, b, c, d).
import { num, op } from '../../math/expr';
import { cst, equation, equationLatex, memberLatex, xt, type Equation } from '../../math/equation';
import { resolve } from '../../math/solve';
import { rat } from '../../math/rational';
import type { Rng } from '../../rng';
import type { Outcome, Question } from '../../exercises/types';
import type { CourseDef, ErrorDef, EtapeStep, Exercise, LessonPart, Level } from '../types';
import {
  NOT_COUNTED_GUESS, NOT_COUNTED_UNDERSTAND, SIGN_CLASSES, buildErrors, choix, decouverte, draw, etapes, exemple, explanation,
  hl, is, lecon, linesScene, makeExercise, options3, redraw, small, step, texted, toks, trouOf, txt, type ErrorSpec,
} from '../calculs/shared';

const ID = 'equations-inconnue-deux-cotes';
const RULE = 'Pour résoudre une équation comme 5x + 3 = 2x + 18, je mets tous les x du même côté, puis je finis comme au cours précédent.';

// ——— Exercice : ax + b = cx + d, avec a > c + 1, x entier ———
interface Params { a: number; b: number; c: number; d: number }
const p = (ex: Exercise): Params => ex.meta as unknown as Params;
const A_RANGE: Record<Level, [number, number]> = { 1: [3, 6], 2: [4, 9], 3: [5, 12] };
const B_RANGE: Record<Level, [number, number]> = { 1: [1, 9], 2: [2, 20], 3: [2, 30] };
const X_RANGE: Record<Level, [number, number]> = { 1: [1, 6], 2: [2, 12], 3: [2, 15] };
const mk = (level: Level, a: number, b: number, c: number, d: number): Exercise => ({
  ...makeExercise(ID, level, op('/', num(d - b), num(a - c))),
  meta: { a, b, c, d } as unknown as Record<string, unknown>,
});
function generate(level: Level, rng: Rng): Exercise {
  return redraw(
    () => {
      const a = draw(rng, A_RANGE[level]);
      const c = draw(rng, [level === 1 ? 1 : 2, a - 2]);
      const x = draw(rng, X_RANGE[level]) * (level > 1 && rng() < 0.5 ? -1 : 1);
      const b = draw(rng, B_RANGE[level]) * (rng() < 0.5 ? -1 : 1);
      return mk(level, a, b, c, b + (a - c) * x);
    },
    (ex) => p(ex).c >= 1 && p(ex).a - p(ex).c >= 2 && p(ex).d !== 0 && (ex.level > 1 || p(ex).d > 0),
  );
}
const eqOf = (ex: Exercise): Equation => equation([xt(p(ex).a), cst(p(ex).b)], [xt(p(ex).c), cst(p(ex).d)]);
/** Les lignes de la résolution ; la division s'écrit « 3x ÷ 3 = 9 ÷ 3 » (pas de fraction en étage). */
const resolution = (ex: Exercise): string[] =>
  resolve(eqOf(ex)).lines.map((l) =>
    l.eq.div === undefined ? equationLatex(l.eq) : `${memberLatex(l.eq.left)} \\div ${l.eq.div} = ${memberLatex(l.eq.right)} \\div ${l.eq.div}`,
  );
/** Écriture en texte (− typographique) : « 3x + 2 = x + 8 ». */
const eqText = (ex: Exercise): string => equationLatex(eqOf(ex)).replace(/-/g, '−');

// ——— Erreurs reconnues ———
const NO = 1e9; // aucune réponse ne vaut ça : l'erreur ne s'applique pas à cette équation
const whole = (n: number, d: number): number => (Number.isInteger(n / d) ? n / d : NO);
const e = (ex: Exercise): number => p(ex).a - p(ex).c;
const q = (ex: Exercise): number => p(ex).d - p(ex).b;
const cx = (c: number): string => (c === 1 ? 'x' : `${c}x`);
const RULE_1 = { n: 1, label: 'Retirer les x de droite', partIndex: 1 };
const RULE_2 = { n: 2, label: 'Compter les x qui restent', partIndex: 3 };
const RULE_3 = { n: 3, label: 'Finir comme avant', partIndex: 5 };
const RULES: Record<string, NonNullable<ErrorDef['rule']>> = {
  'ajouter-x': RULE_1,
  'x-oublie': RULE_2,
  'nombre-mal-deplace': RULE_3,
  'signe-resultat': RULE_3,
};
const redrawWhere = (ok: (ex: Exercise) => boolean) => (level: Level, rng: Rng): Exercise => redraw(() => generate(level, rng), ok);

const specs: ErrorSpec[] = [
  {
    id: 'ajouter-x',
    family: 'calcul',
    detect: (ex, given) => is(given, whole(q(ex), p(ex).a + p(ex).c)),
    text: (ex) =>
      `Tu as ajouté ${cx(p(ex).c)} au lieu de le retirer. Pour le faire disparaître à droite, on le retire des deux côtés : à gauche, ${p(ex).a}x − ${cx(p(ex).c)} = ${e(ex)}x.`,
    draw: redrawWhere((ex) => whole(q(ex), p(ex).a + p(ex).c) !== NO),
    sample: (ex) => whole(q(ex), p(ex).a + p(ex).c),
  },
  {
    id: 'x-oublie',
    family: 'calcul',
    detect: (ex, given) => is(given, whole(q(ex), p(ex).a)),
    text: (ex) =>
      `Tu as oublié le ${cx(p(ex).c)} de droite. On le retire des deux côtés : ${p(ex).a}x − ${cx(p(ex).c)} = ${e(ex)}x. On divise donc par ${e(ex)}, pas par ${p(ex).a}.`,
    draw: redrawWhere((ex) => whole(q(ex), p(ex).a) !== NO),
    sample: (ex) => whole(q(ex), p(ex).a),
  },
  {
    id: 'nombre-mal-deplace',
    family: 'calcul',
    detect: (ex, given) => is(given, whole(p(ex).d + p(ex).b, e(ex))),
    text: (ex) => {
      const { b, d } = p(ex);
      const B = Math.abs(b);
      return b > 0
        ? `Tu as ajouté ${B} au lieu de le retirer. Quand les x sont du même côté, on retire ${B} des deux côtés : ${txt(d)} − ${B} = ${txt(q(ex))}.`
        : `Tu as retiré ${B} au lieu de l’ajouter. Dans ${e(ex)}x − ${B}, le ${B} est retiré : on l’ajoute des deux côtés, ${txt(d)} + ${B} = ${txt(q(ex))}.`;
    },
    draw: redrawWhere((ex) => whole(p(ex).d + p(ex).b, e(ex)) !== NO),
    sample: (ex) => whole(p(ex).d + p(ex).b, e(ex)),
  },
  {
    id: 'signe-resultat',
    family: 'signe',
    detect: (ex, given) => ex.answer.n !== 0 && is(given, -ex.answer.n),
    text: (ex) =>
      `Le signe de x est faux : ${txt(q(ex))} ÷ ${e(ex)} = ${txt(ex.answer.n)}. ${
        q(ex) < 0 ? 'Un nombre négatif divisé par un nombre positif donne un résultat négatif.' : 'Un nombre positif divisé par un nombre positif donne un résultat positif.'
      }`,
    draw: redrawWhere((ex) => q(ex) < 0 || p(ex).b < 0),
    sample: (ex) => -ex.answer.n,
  },
];
const errors: ErrorDef[] = buildErrors(specs, resolution).map((x): ErrorDef => ({ ...x, rule: RULES[x.id] as NonNullable<ErrorDef['rule']> }));

// ——— Questions ———
const saisieQ = (ex: Exercise): Question => ({ kind: 'saisie', ex, promptLatex: `${equationLatex(eqOf(ex))} \\quad\\text{donc}\\quad x = \\square` });
const customQuestion: CourseDef['customQuestion'] = (kind, ctx) => {
  const trap = errors.find((x) => x.id === ctx.trapErrorType);
  const ex = trap ? trap.trap(ctx.level, ctx.rng) : generate(ctx.level, ctx.rng);
  return kind === 'resoudre' ? { kind: 'resoudre', ex, start: eqOf(ex) } : saisieQ(ex);
};

const OTHER = (ex: Exercise): string => {
  const { b, c } = p(ex);
  return `Pour résoudre ${eqText(ex)} : on retire ${cx(c)} des deux côtés, puis on ${b > 0 ? 'retire' : 'ajoute'} ${Math.abs(b)}, puis on divise par ${e(ex)}.`;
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
const REGLE1 = '**Je retire les x de droite des deux côtés : ils disparaissent à droite.**';
const REGLE2 = '**Je compte les x qui restent à gauche : je soustrais les nombres devant x. x veut dire 1x.**';
const REGLE3 = '**Je finis comme avant : je fais l’opération contraire du nombre seul (retirer + 4, ajouter − 4), puis je divise par le nombre devant x.**';

const guess = choix(
  mk(1, 5, 1, 2, 10),
  'À ton avis, quel nombre cache x dans 5x + 1 = 2x + 10 ?',
  options3(
    ['9', '9 donne 5 × 9 + 1 = 46 à gauche, mais 2 × 9 + 10 = 28 à droite. Les deux côtés doivent être égaux.'],
    ['2', '2 donne 5 × 2 + 1 = 11 à gauche, mais 2 × 2 + 10 = 14 à droite. Les deux côtés doivent être égaux.'],
    ['3', 'Oui : 5 × 3 + 1 = 16 et 2 × 3 + 10 = 16. Le cours te montre comment le trouver à coup sûr.'],
  ),
  2,
  '5x + 1 = 2x + 10',
);

const retirer: EtapeStep[] = [
  step('Il y a des x des deux côtés. Pour résoudre, je veux **tous les x du même côté**. Ici, il y en a moins à droite : je retire ceux-là.', {
    scene: linesScene(['', hl('6x'), ' + 2 = ', hl('2x'), ' + 14']),
  }),
  step('Pour faire disparaître 2x à droite, on fait le contraire de « plus 2x » : on le retire, des deux côtés.', {
    scene: linesScene(['6x + 2 = 2x + 14']),
    after: linesScene(['6x + 2 = 2x + 14'], ['6x + 2 ', hl('− 2x'), ' = 2x + 14 ', hl('− 2x')]),
    action: trouOf('Pour faire disparaître 2x à droite, je [ ? ] 2x des deux côtés.', ['retire', 'ajoute'], 0, {
      1: 'Ajouter 2x ferait 4x à droite, au lieu de le faire disparaître. Il faut retirer 2x.',
    }),
  }),
  step(undefined, { scene: linesScene(['6x + 2 = 2x + 14'], ['6x + 2 − 2x = 2x + 14 − 2x'], ['6x + 2 − 2x = 14']), rule: { n: 1, text: REGLE1 } }),
];

const compter: EtapeStep[] = [
  step('Prenons **7x + 3 = x + 21**. Je retire x des deux côtés. À gauche, je regroupe les x : il reste 7x − x.', {
    scene: linesScene(['7x + 3 = x + 21'], ['7x + 3 − x = x + 21 − x'], ['7x + 3 − x = 21']),
  }),
  step('x veut dire 1x. Je soustrais donc les nombres devant x : 7 − 1.', {
    scene: linesScene(['7x + 3 − x = 21']),
    after: linesScene(['7x + 3 − x = 21'], ['', hl('6x'), ' + 3 = 21']),
    action: trouOf('Dans 7x − x, il reste [ ? ] x.', ['8', '6'], 1, {
      0: 'On retire x, on ne l’ajoute pas : 7 − 1 = 6, et non 7 + 1.',
    }),
  }),
  step(undefined, { scene: linesScene(['7x + 3 = x + 21'], ['7x + 3 − x = 21'], ['6x + 3 = 21']), rule: { n: 2, text: REGLE2 } }),
];

const finir: EtapeStep[] = [
  step('Après avoir mis les x du même côté, on retrouve **une équation du cours précédent** : 2x + 4 = 14.', {
    scene: linesScene(['5x + 4 = 3x + 14'], ['5x + 4 − 3x = 14'], [hl('2x + 4 = 14')]),
  }),
  step('Je commence par le nombre seul, comme au cours précédent.', {
    scene: linesScene(['2x + 4 = 14']),
    after: linesScene(['2x + 4 = 14'], ['2x + 4 ', hl('− 4'), ' = 14 ', hl('− 4')]),
    action: trouOf('Je commence par [ ? ].', ['retirer 4', 'diviser par 2'], 0, {
      1: 'Si on divise d’abord par 2, il faut aussi diviser le 4. On retire d’abord le nombre seul.',
    }),
  }),
  step(undefined, { scene: linesScene(['2x + 4 = 14'], ['2x = 10'], ['x = 5']), rule: { n: 3, text: REGLE3 } }),
];

const exGuide = mk(1, 5, -2, 2, -14); // 5x − 2 = 2x − 14, x = −4 (résultat négatif, non montré par la leçon)

const parts: LessonPart[] = [
  texted(decouverte(guess), {
    title: 'Des x des deux côtés',
    intro: ['Dans cette équation, il y a des x à gauche et à droite.', 'Tu apprends à mettre tous les x du même côté, pour retrouver une équation que tu sais déjà résoudre.'],
    mention: NOT_COUNTED_GUESS,
  }),
  etapes(RULE_1.label, retirer),
  texted(
    decouverte(
      choix(
        mk(1, 5, 5, 2, 17),
        'Dans quelle équation commence-t-on par retirer les x de droite ?',
        options3(
          ['Dans A, 3x + 5 = 17', 'Dans A, il n’y a pas de x à droite : on retire 5 tout de suite.'],
          ['Dans B, 5x + 5 = 2x + 17', 'Oui : dans B, il y a 2x à droite, on le retire d’abord.'],
          ['Dans les deux', 'Il faut des x à droite pour avoir à les retirer.'],
        ),
        1,
      ),
    ),
    {
      title: 'Comparer deux cas',
      intro: ['Regarde s’il y a des x à droite du signe =.'],
      mention: NOT_COUNTED_UNDERSTAND,
      compare: {
        a: { label: 'Équation A', latex: '3x + 5 = 17' },
        b: { label: 'Équation B', latex: '5x + 5 = 2x + 17' },
        note: '',
        inPlace: true,
        highlight: { a: toks('3x + 5 = ', hl('17')), b: toks('5x + 5 = ', hl('2x'), ' + 17') },
        after: ['Dans A, on retire 5 tout de suite.', 'Dans B, on retire d’abord 2x.'],
      },
    },
  ),
  etapes(RULE_2.label, compter),
  lecon(
    small(mk(1, 9, 4, 4, 24), '9x + 4 = 4x + 24', 'On retire 4x des deux côtés. Combien de x reste-t-il à gauche ?', [
      ['9x', 'Le 4x de droite est aussi retiré à gauche : 9x − 4x = 5x, et non 9x.'],
      ['5x', 'Oui : 9 − 4 = 5.'],
      ['13x', 'On retire 4x, on ne l’ajoute pas : 9 − 4 = 5.'],
    ], 1),
  ),
  etapes(RULE_3.label, finir),
  lecon(
    small(mk(1, 5, 6, 3, 2), '2x + 6 = 2', 'On a mis les x du même côté : il reste 2x + 6 = 2. On retire 6 des deux côtés, mais 2 est plus petit que 6. Que vaut 2x ?', [
      ['2x = −4', 'Oui : on retire 6 des deux côtés, 2 − 6 = −4 : on passe sous zéro.'],
      ['2x = 8', 'On retire 6, on ne l’ajoute pas : 2 − 6, et non 2 + 6.'],
      ['2x = 4', '2 − 6 passe sous zéro : on recule de 6 depuis 2, le résultat est négatif, −4.'],
    ], 0),
  ),
  texted(exemple({ kind: 'resoudre', ex: exGuide, start: eqOf(exGuide), guided: true }), {
    title: 'On le fait ensemble',
    subtitle: 'Résous 5x − 2 = 2x − 14. À chaque ligne, une aide te dit quoi faire.',
  }),
  etapes('Place aux 5 exercices de fin', [
    step('**5 exercices sans aide**, comme en contrôle. Il faut en réussir **4**. Sinon, ce n’est pas grave : tu feras une autre série de 5, sans refaire la leçon.'),
  ]),
];

export const equationsInconnueDeuxCotes: CourseDef = {
  id: ID,
  moduleId: 'essais',
  order: 5,
  title: 'Résoudre ax + b = cx + d',
  shortTitle: 'ax + b = cx + d',
  rule: RULE,
  parts,
  // pas de série de pratique : la pastille s'arrête avant l'exemple guidé
  lessonLength: parts.findIndex((x) => x.type === 'question' && x.activity === 'exemple'),
  unePhrase: true,
  endExercises: { count: 5, kind: 'saisie', mix: ['resoudre', 'resoudre', 'resoudre', 'resoudre', 'resoudre'] },
  formats: ['saisie', 'resoudre', 'resoudre'],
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
      'Je retire les x de droite des deux côtés.',
      'Je compte les x qui restent à gauche : je soustrais les nombres devant x.',
      'Je finis comme avant : je fais l’opération contraire du nombre seul, puis je divise.',
    ],
    examples: ['4x + 5 = x + 14 ; 3x + 5 = 14 ; 3x = 9 ; x = 3', '5x − 4 = 2x + 8 ; 3x − 4 = 8 ; 3x = 12 ; x = 4'],
    mistake: { wrong: '7x + 1 = 3x + 13, donc x = 12 ÷ 7', why: 'On a oublié de retirer **3x** : à gauche, 7x − 3x = 4x, donc x = 12 ÷ 4 = 3.' },
    tip: 'Écris une ligne par opération : d’abord retirer le x de droite, ensuite le nombre seul, enfin diviser.',
  },
};
