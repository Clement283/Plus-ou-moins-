// Cours 7 v5 : les maths du cours (générateur, formes des exercices de fin, calculs-pièges, un message par erreur du moteur).
// La forme (écrans, lectures d'affilée, règles des erreurs, exemple guidé…) est vérifiée par contract.test.ts.
import { describe, expect, it } from 'vitest';
import { inequationsIntervallesV5 as course, intervalExercise } from '../../src/courses/essais/inequations-intervalles-v5';
import { gradeIntervalle, intervalleQuestion, type IntervalleQuestion } from '../../src/exercises/intervalle';
import { INTERVAL_ERROR_TEXT, type IntervalInput } from '../../src/math/intervalle';
import { seededRng } from '../../src/rng';
import type { Level } from '../../src/courses/types';

const metaOf = (ex: { meta?: unknown }): { rel: string; b: number } => ex.meta as { rel: string; b: number };
const RANGE: Record<Level, [number, number]> = { 1: [1, 9], 2: [10, 30], 3: [10, 99] };
const asQuestion = (ex: ReturnType<typeof course.generate>): IntervalleQuestion => intervalleQuestion(ex, metaOf(ex).rel as never, metaOf(ex).b);

describe('inequations-intervalles-v5 : générateur', () => {
  it('borne dans la plage du niveau, jamais 0, les quatre symboles, les deux signes', () => {
    const rng = seededRng(5);
    for (const level of [1, 2, 3] as Level[]) {
      const rels = new Set<string>();
      let negatives = 0;
      for (let i = 0; i < 600; i++) {
        const ex = course.generate(level, rng);
        const { rel, b } = metaOf(ex);
        expect(ex.level).toBe(level);
        expect(ex.courseId).toBe(course.id);
        expect(Math.abs(b)).toBeGreaterThanOrEqual(RANGE[level][0]);
        expect(Math.abs(b)).toBeLessThanOrEqual(RANGE[level][1]);
        expect(ex.answer.n).toBe(b);
        rels.add(rel);
        if (b < 0) negatives++;
      }
      expect([...rels].sort()).toEqual(['<', '<=', '>', '>=']);
      expect(negatives / 600, `niveau ${level}`).toBeGreaterThan(level === 1 ? 0.25 : 0.4);
      expect(negatives / 600, `niveau ${level}`).toBeLessThan(level === 1 ? 0.42 : 0.6);
    }
  });

  it('les 5 exercices de fin tournent : quatre symboles, +∞ et −∞, une borne négative', () => {
    const rng = seededRng(11);
    const qs = [0, 1, 2, 3, 4].map((index) => course.customQuestion!('intervalle', { rng, level: 1, timesSeen: 0, index }) as IntervalleQuestion);
    const forms = qs.map((q) => metaOf(q.ex));
    expect(new Set(forms.map((f) => f.rel)).size).toBe(4);
    expect(forms.some((f) => f.b < 0)).toBe(true);
    expect(forms.some((f) => f.rel === '<' || f.rel === '<=')).toBe(true);
    expect(forms.some((f) => f.rel === '>' || f.rel === '>=')).toBe(true);
    for (const q of qs) expect(q.ex.level).toBe(1);
  });
});

describe('inequations-intervalles-v5 : calculs-pièges et messages', () => {
  // une réponse fausse typique par erreur, sur x < 3 (]−∞ , 3[) ou x > −2 (]−2 , +∞[)
  const wrong: Record<string, { rel: string; b: number; input: IntervalInput }> = {
    cote: { rel: '<', b: 3, input: { left: ']', lo: '3', hi: '+∞', right: '[' } },
    ordre: { rel: '<', b: 3, input: { left: ']', lo: '3', hi: '−∞', right: '[' } },
    'signe-borne': { rel: '>', b: -2, input: { left: ']', lo: '2', hi: '+∞', right: '[' } },
    crochet: { rel: '<', b: 3, input: { left: ']', lo: '−∞', hi: '3', right: ']' } },
    'crochet-infini': { rel: '>=', b: 3, input: { left: '[', lo: '3', hi: '+∞', right: ']' } },
  };

  it('chaque erreur de la liste est reconnue par le moteur et a son propre message, sur chaque niveau', () => {
    expect(Object.keys(wrong)).toEqual(course.errors.map((e) => e.id));
    const rng = seededRng(3);
    for (const e of course.errors) {
      const w = wrong[e.id]!;
      const q = asQuestion(intervalExercise(1, w.rel as never, w.b));
      const g = gradeIntervalle(q, w.input, null);
      expect(g.errorId, e.id).toBe(e.id);
      const text = course.feedbackText!(q, { correct: false, unfinished: false, errorType: e.id, errorFamily: e.family, given: g.given, expected: g.expected })!;
      expect(text, e.id).toBeTruthy();
      expect(text, e.id).not.toBe(`${INTERVAL_ERROR_TEXT[g.errorId!].title} ${INTERVAL_ERROR_TEXT[g.errorId!].message}`);
      for (const level of [1, 2, 3] as Level[]) {
        const ex = e.trap(level, rng);
        expect(ex.level).toBe(level);
        expect(e.explain(ex).rule).toBeTruthy();
      }
    }
  });

  it('les messages nomment le cas et ne disent ni « comprise » ni « ouvert » ni « fermé »', () => {
    for (const e of course.errors) {
      const w = wrong[e.id]!;
      const q = asQuestion(intervalExercise(1, w.rel as never, w.b));
      const text = course.feedbackText!(q, { correct: false, unfinished: false, errorType: e.id, errorFamily: e.family, given: '', expected: '' })!;
      expect(text, e.id).not.toMatch(/comprise|ouvert|fermé|gardée/);
      expect(text, e.id).toMatch(/\d|∞/);
    }
    // mauvaises bornes sans autre erreur reconnue : message du cours aussi
    const q = asQuestion(intervalExercise(1, '<', 3));
    const g = gradeIntervalle(q, { left: ']', lo: '−∞', hi: '5', right: '[' }, null);
    expect(g.errorId).toBe('borne');
    expect(course.feedbackText!(q, { correct: false, unfinished: false, errorType: 'borne', errorFamily: 'calcul', given: '', expected: '' })).toContain('−∞ et 3');
  });

  it('la bonne réponse n’a pas de message ; tous les symboles ont une réponse juste', () => {
    for (const [rel, b, input] of [
      ['<', 3, { left: ']', lo: '−∞', hi: '3', right: '[' }],
      ['<=', -4, { left: ']', lo: '−∞', hi: '−4', right: ']' }],
      ['>', -2, { left: ']', lo: '−2', hi: '+∞', right: '[' }],
      ['>=', 5, { left: '[', lo: '5', hi: '+∞', right: '[' }],
    ] as const) {
      const q = asQuestion(intervalExercise(1, rel, b));
      const g = gradeIntervalle(q, input, null);
      expect(g.correct, `${rel} ${b}`).toBe(true);
      expect(course.feedbackText!(q, { correct: true, unfinished: false, errorType: null, errorFamily: null, given: '', expected: '' })).toBeNull();
    }
  });
});
