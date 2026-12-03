import { describe, expect, it } from 'vitest';
import { courseRunItems, getCourse, seededRng } from '@pom/engine';
import { bonneReponseCourante, pas } from './deroule';
import type { Session } from './deroule';

/** Joue tout le cours avec de bonnes réponses ; renvoie les pas vus. */
function jouerJuste(courseId: string, graine = 1, max = 400) {
  const s: Session = { courseId, graine, journal: [] };
  const vus = [pas(s)];
  while (!vus.at(-1)!.fini && s.journal.length < max) {
    s.journal.push(bonneReponseCourante(s));
    vus.push(pas(s));
  }
  return { s, vus };
}

describe('déroulé rejoué depuis le journal', () => {
  it('même graine et même journal : même pas', () => {
    const s = { courseId: 'equations-tester-solution', graine: 3, journal: ['suite', '1', '2'] };
    expect(pas(s)).toEqual(pas({ ...s, journal: [...s.journal] }));
  });

  it('le premier pas est le premier écran, sans retour', () => {
    const p = pas({ courseId: 'equations-tester-solution', graine: 1, journal: [] });
    expect(p.numero).toBe(1);
    expect(p.retour).toBeNull();
    expect(p.fini).toBe(false);
    expect(p.ecran.texte).toContain('Une équation pose une question');
  });

  it('de bonnes réponses vont au bout, une fois chaque question, sans retour « faux »', () => {
    for (const id of ['equations-tester-solution', 'c06-diviser-deux', 'c00-bien-ecrire']) {
      const { s, vus } = jouerJuste(id);
      expect(vus.at(-1)!.fini, id).toBe(true);
      const nq = courseRunItems(getCourse(id), seededRng(1)).filter((i) => i.type === 'question').length;
      expect(vus.filter((p) => p.ecran.format !== null && p.itemId?.startsWith('partie')).length, id).toBeGreaterThanOrEqual(nq);
      expect(s.journal.length, id).toBeLessThan(400);
      for (const p of vus) expect(p.juste, `${id} ${p.numero} ${p.retour}`).not.toBe(false);
    }
  });

  it('une réponse fausse à une saisie : un retour, et la question revient plus loin', () => {
    const s: Session = { courseId: 'c06-diviser-deux', graine: 1, journal: [] };
    let p = pas(s);
    while (!(p.ecran.format && /nombre/.test(p.ecran.format))) {
      s.journal.push(bonneReponseCourante(s));
      p = pas(s);
    }
    const id = p.itemId;
    s.journal.push('123456');
    const apres = pas(s);
    expect(apres.retour).not.toBeNull();
    expect(apres.juste).toBe(false);
    let revient = false;
    for (let k = 0; k < 40 && !revient; k++) {
      s.journal.push(bonneReponseCourante(s));
      revient = pas(s).itemId === id;
    }
    expect(revient).toBe(true);
  });

  it('une réponse illisible n\'avance pas', () => {
    const s: Session = { courseId: 'equations-tester-solution', graine: 1, journal: [] };
    const avant = pas(s);
    s.journal.push('je ne sais pas');
    const p = pas(s);
    expect(p.numero).toBe(avant.numero);
    expect(p.ecran.texte).toBe(avant.ecran.texte);
    expect(p.retour).toMatch(/Je ne peux pas lire/);
    expect(p.juste).toBe(false);
  });

  it('une étape à action est un pas à part, et un écran sans question avance avec « suite »', () => {
    const s: Session = { courseId: 'equations-tester-solution', graine: 1, journal: [] };
    s.journal.push(bonneReponseCourante(s)); // question 1
    const p2 = pas(s);
    expect(p2.ecran.format).toBeNull(); // « Une équation est une question… »
    s.journal.push('suite');
    const p3 = pas(s);
    expect(p3.numero).toBe(p2.numero + 1);
    expect(p3.ecran.format).toMatch(/numéro/); // le trou, même écran d'explication
    expect(p3.itemId).toBe(p2.itemId);
  });
});
