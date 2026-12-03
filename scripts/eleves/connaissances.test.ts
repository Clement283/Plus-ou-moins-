import { describe, expect, it } from 'vitest';
import { acquisDuCours, connaissances, notionsDuCours, ordreDesCours } from './connaissances';
import { mesurer, moyenne } from './mesures';

describe('connaissances des élèves', () => {
  it('ordre des cours : les relatifs d\'abord, puis les équations', () => {
    const o = ordreDesCours();
    expect(o[0]).toBe('c00-bien-ecrire');
    expect(o.indexOf('equations-tester-solution')).toBeGreaterThan(o.indexOf('c07-multiplier-plusieurs'));
    expect(new Set(o).size).toBe(o.length);
  });

  it('acquis d\'un cours : « Je sais faire » et « Mots nouveaux »', () => {
    const a = acquisDuCours('c06-diviser-deux');
    expect(a).toHaveLength(5);
    expect(a.some((l) => l.startsWith('quotient'))).toBe(true);
    expect(acquisDuCours('cours-inconnu')).toEqual([]);
  });

  it('90 / 50 / 25 % des acquis des cours précédents, graine reproductible', () => {
    const avant = ordreDesCours().slice(0, ordreDesCours().indexOf('equations-tester-solution')).flatMap(acquisDuCours);
    expect(avant.length).toBeGreaterThan(20);
    for (const [p, t] of [['fort', 0.9], ['moyen', 0.5], ['faible', 0.25]] as const) {
      const k = connaissances('equations-tester-solution', p, 4);
      expect(k.retenus).toHaveLength(Math.round(t * avant.length));
      expect([...k.retenus, ...k.oublies].sort()).toEqual([...avant].sort());
      expect(connaissances('equations-tester-solution', p, 4)).toEqual(k);
    }
    expect(connaissances('equations-tester-solution', 'moyen', 4)).not.toEqual(connaissances('equations-tester-solution', 'moyen', 5));
    expect(connaissances('c00-bien-ecrire', 'fort', 1)).toEqual({ retenus: [], oublies: [] });
  });
});

describe('dosage', () => {
  it('mesure un cours et la moyenne des cours', () => {
    const m = mesurer('equations-tester-solution');
    expect(m.questions).toBeGreaterThan(3);
    expect(m.ecrans).toBeGreaterThan(m.questions);
    expect(m.mots).toBeGreaterThan(100);
    expect(m.notions).toBe(notionsDuCours('equations-tester-solution'));
    expect(m.notions).toBeGreaterThan(0);
    const moy = moyenne();
    expect(moy.ecrans).toBeGreaterThan(0);
    expect(moy.notions).toBeGreaterThan(0);
  });
});
