// Cours 7 v4 (intervalles) : générateur, calculs-pièges et un test par message du cours (pas de test de texte exact).
import { describe, expect, it } from 'vitest';
import { checkAnswer, intervalleQuestion, type Answer, type IntervalInput } from '../../src';
import { inequationsIntervallesV4 as course } from '../../src/courses/essais/inequations-intervalles-v4';
import { feedbackFor } from '../../src/feedback';
import { seededRng } from '../../src/rng';
import { LEVELS, DRAWS } from './helpers';
import type { Exercise, Level } from '../../src/courses/types';

type Rel = '<' | '<=' | '>' | '>=';
const metaOf = (ex: Exercise) => ex.meta as { rel: Rel; bound: number };
const RANGE: Record<Level, [number, number]> = { 1: [1, 9], 2: [10, 30], 3: [10, 99] };
const inp = (left: '[' | ']', lo: string, hi: string, right: '[' | ']'): IntervalInput => ({ left, lo, hi, right });
const ans = (i: IntervalInput): Answer => ({ interval: i, symbol: null, hinted: false });
const exOf = (rel: Rel, b: number): Exercise => ({ ...course.generate(1, seededRng(1)), meta: { rel, bound: b } });
const run = (rel: Rel, b: number, i: IntervalInput) => {
  const q = intervalleQuestion(exOf(rel, b), rel, b);
  const o = checkAnswer(course, q, ans(i));
  const f = feedbackFor(course, q, ans(i), o);
  return { o, text: 'message' in f ? (f.message ?? '') : '' };
};

describe('inequations-intervalles-v4', () => {
  it('générateur : bornes du niveau, jamais 0, quatre symboles, signes selon le niveau', () => {
    const rng = seededRng(5);
    for (const level of LEVELS) {
      const rels = new Set<string>();
      let neg = 0;
      for (let i = 0; i < DRAWS; i++) {
        const e = course.generate(level, rng);
        const { rel, bound } = metaOf(e);
        rels.add(rel);
        expect(Math.abs(bound), `niveau ${level}`).toBeGreaterThanOrEqual(RANGE[level][0]);
        expect(Math.abs(bound)).toBeLessThanOrEqual(RANGE[level][1]);
        expect(e.answer.n).toBe(bound);
        if (bound < 0) neg++;
      }
      expect(rels.size).toBe(4);
      expect(neg / DRAWS).toBeGreaterThan(level === 1 ? 0.25 : 0.4);
      expect(neg / DRAWS).toBeLessThan(level === 1 ? 0.42 : 0.6);
    }
  });

  it('calculs-pièges : chaque erreur reste possible à tous les niveaux', () => {
    for (const level of LEVELS)
      for (const err of course.errors) {
        const e = err.trap(level, seededRng(3));
        expect(e.level).toBe(level);
        expect(metaOf(e).bound).not.toBe(0);
      }
  });

  it('bonne réponse : x < 3 donne ]−∞ , 3[ et x ≥ −2 donne [−2 , +∞[', () => {
    expect(run('<', 3, inp(']', '−∞', '3', '[')).o.correct).toBe(true);
    expect(run('>=', -2, inp('[', '−2', '+∞', '[')).o.correct).toBe(true);
  });

  it.each([
    ['cote', '<', 3, inp(']', '3', '+∞', '[')],
    ['ordre', '<', 3, inp(']', '3', '−∞', '[')],
    ['signe-borne', '>', -2, inp(']', '2', '+∞', '[')],
    ['crochet', '<', 3, inp(']', '−∞', '3', ']')],
    ['crochet-infini', '>=', 3, inp('[', '3', '+∞', ']')],
  ] as const)('erreur %s : reconnue, message propre, règle du cours', (id, rel, b, i) => {
    const { o, text } = run(rel, b, i);
    expect(o.errorType).toBe(id);
    expect(text.length).toBeGreaterThan(20);
    expect(course.errors.find((e) => e.id === id)?.rule).toBeDefined();
  });

  it('messages vrais dans les deux sens (comprise / exclue, haut / bas)', () => {
    expect(run('<=', -5, inp(']', '−∞', '−5', '[')).text).toMatch(/comprise.*fermé/);
    expect(run('<', 3, inp(']', '−∞', '3', ']')).text).toMatch(/exclue.*ouvert/);
    expect(run('>', 4, inp('[', '−∞', '4', ']')).text).toMatch(/toujours ouvert/);
    expect(run('>', 4, inp(']', '4', '−∞', '[')).text).toMatch(/4 puis \+∞/);
    expect(run('<', 4, inp(']', '4', '+∞', '[')).text).toMatch(/descendent/);
    expect(run('>', 4, inp(']', '−∞', '4', '[')).text).toMatch(/montent/);
  });

  it('réponse hors liste : message de secours vrai', () => {
    const { o, text } = run('<', 3, inp(']', '−∞', '+∞', '['));
    expect(o.errorType).toBe('borne');
    expect(text).toMatch(/Vérifie les deux bornes/);
  });
});
