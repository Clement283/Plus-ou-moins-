// Cours 7 (version 6) : le générateur, les calculs-pièges et un message par erreur reconnue.
// La forme du cours (écrans, lectures, règles des erreurs, exercices de fin) est vérifiée par contract.test.ts.
import { describe, expect, it } from 'vitest';
import { inequationsIntervallesV6 as course } from '../../src/courses/essais/inequations-intervalles-v6';
import { courseRunItems } from '../../src';
import { checkAnswer } from '../../src/exercises/check';
import { type IntervalInput, intervalText } from '../../src/math/intervalle';
import { intervalleQuestion, type IntervalleQuestion } from '../../src/exercises/intervalle';
import { seededRng } from '../../src/rng';
import type { Exercise, Level } from '../../src/courses/types';

type Meta = { rel: '<' | '<=' | '>' | '>='; b: number };
const meta = (ex: Exercise): Meta => ex.meta as Meta;
const RANGE: Record<Level, [number, number]> = { 1: [1, 9], 2: [10, 30], 3: [10, 99] };
const LEVELS: Level[] = [1, 2, 3];
const m = (n: number): string => (n < 0 ? `−${-n}` : `${n}`);

/** Une réponse fausse typique pour chaque erreur (et la bonne pour 'juste'). */
function written(id: string, q: IntervalleQuestion): IntervalInput {
  const { rel, b } = meta(q.ex);
  const left = rel === '>' || rel === '>=';
  const incl = rel === '<=' || rel === '>=';
  const x = m(b);
  const open = (inclusive: boolean, side: 'l' | 'r'): '[' | ']' => (side === 'l' ? (inclusive ? '[' : ']') : inclusive ? ']' : '[');
  switch (id) {
    case 'cote':
      return left ? { left: ']', lo: '−∞', hi: x, right: open(incl, 'r') } : { left: open(incl, 'l'), lo: x, hi: '+∞', right: '[' };
    case 'ordre':
      return left ? { left: ']', lo: '+∞', hi: x, right: '[' } : { left: ']', lo: x, hi: '−∞', right: '[' };
    case 'signe-borne':
      return left ? { left: open(incl, 'l'), lo: m(-b), hi: '+∞', right: '[' } : { left: ']', lo: '−∞', hi: m(-b), right: open(incl, 'r') };
    case 'crochet':
      return left ? { left: open(!incl, 'l'), lo: x, hi: '+∞', right: '[' } : { left: ']', lo: '−∞', hi: x, right: open(!incl, 'r') };
    case 'crochet-infini':
      return left ? { left: open(incl, 'l'), lo: x, hi: '+∞', right: ']' } : { left: '[', lo: '−∞', hi: x, right: open(incl, 'r') };
    default:
      return left ? { left: open(incl, 'l'), lo: x, hi: '+∞', right: '[' } : { left: ']', lo: '−∞', hi: x, right: open(incl, 'r') };
  }
}
const grade = (q: IntervalleQuestion, input: IntervalInput) => checkAnswer(course, q, { interval: input, symbol: null, hinted: false });

describe('inequations-intervalles-v6', () => {
  it('le générateur : bornes du niveau, les 4 symboles, négatives au niveau 1 une fois sur trois environ', () => {
    for (const level of LEVELS) {
      const rng = seededRng(11 + level);
      const seen = new Set<string>();
      let neg = 0;
      for (let i = 0; i < 600; i++) {
        const ex = course.generate(level, rng);
        const { rel, b } = meta(ex);
        expect(ex.level).toBe(level);
        expect(ex.courseId).toBe(course.id);
        expect(ex.answer.n).toBe(b);
        expect(Math.abs(b)).toBeGreaterThanOrEqual(RANGE[level][0]);
        expect(Math.abs(b)).toBeLessThanOrEqual(RANGE[level][1]);
        seen.add(rel);
        if (b < 0) neg++;
      }
      expect(seen.size).toBe(4);
      if (level === 1) {
        expect(neg / 600).toBeGreaterThan(0.2);
        expect(neg / 600).toBeLessThan(0.45);
      }
    }
  });

  it('les 5 exercices de fin tournent : 4 symboles, une borne négative, ∞ des deux côtés', () => {
    for (const seed of [3, 4, 5]) {
      const fins = courseRunItems(course, seededRng(seed)).filter((i) => i.type === 'question' && i.activity === 'fin');
      const exs = fins.map((f) => (f.type === 'question' && 'ex' in f.question ? meta(f.question.ex) : null)) as Meta[];
      expect(new Set(exs.slice(0, 4).map((e) => e.rel)).size).toBe(4);
      expect(exs.some((e) => e.b < 0)).toBe(true);
      expect(exs.some((e) => e.rel === '<' || e.rel === '<=')).toBe(true);
      expect(exs.some((e) => e.rel === '>' || e.rel === '>=')).toBe(true);
    }
  });

  it('chaque calcul-piège donne l’erreur voulue, avec un message qui montre l’écriture juste', () => {
    for (const level of LEVELS) {
      const rng = seededRng(5 + level);
      for (const id of ['cote', 'ordre', 'signe-borne', 'crochet', 'crochet-infini']) {
        const e = course.errors.find((x) => x.id === id)!;
        for (let i = 0; i < 40; i++) {
          const ex = e.trap(level, rng);
          if (id === 'signe-borne') expect(meta(ex).b).toBeLessThan(0);
          const q = intervalleQuestion(ex, meta(ex).rel, meta(ex).b);
          const o = grade(q, written(id, q));
          expect(o.correct, `${id} ${intervalText(q.expected)}`).toBe(false);
          expect(o.errorType).toBe(id);
          const text = course.feedbackText!(q, o)!;
          expect(text, id).toBeTruthy();
          if (id === 'signe-borne') expect(text).toContain(m(meta(ex).b));
          if (id === 'crochet') expect(text).toMatch(/[[\]]/);
          if (id === 'crochet-infini') expect(text).toMatch(/\]−∞|\+∞\[/);
        }
      }
    }
  });

  it('la bonne réponse est juste, et des cases vides ont un message', () => {
    const ex = course.generate(1, seededRng(1));
    const q = intervalleQuestion(ex, meta(ex).rel, meta(ex).b);
    const ok = grade(q, written('juste', q));
    expect(ok.correct).toBe(true);
    expect(course.feedbackText!(q, ok)).toBeNull();
    const vide = grade(q, { left: '[', lo: '', hi: '', right: ']' });
    expect(course.feedbackText!(q, vide)).toContain('Remplis');
  });
});
