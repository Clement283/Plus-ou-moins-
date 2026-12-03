import { describe, expect, it } from 'vitest';
import { courseRunItems, ESSAIS, getCourse, MODULES, seededRng } from '@pom/engine';
import type { Question } from '@pom/engine';
import { explicationTexte, questionTexte } from './rendu';

const tousLesCours = (): string[] => [...MODULES.flatMap((m) => m.courseIds), ...ESSAIS.courseIds];
const items = (id: string) => courseRunItems(getCourse(id), seededRng(1));

describe('rendu en texte', () => {
  it('tous les écrans de tous les cours se rendent, avec un texte non vide', () => {
    for (const id of tousLesCours()) {
      for (const it of items(id)) {
        const ecrans = it.type === 'question' ? [questionTexte(it, it.question)] : explicationTexte(it);
        expect(ecrans.length, `${id} ${it.itemId}`).toBeGreaterThan(0);
        for (const e of ecrans) expect(e.texte.trim().length, `${id} ${it.itemId}`).toBeGreaterThan(0);
      }
    }
  });

  it('une question a toujours un format de réponse ; une explication sans action n\'en a pas', () => {
    for (const it of items('equations-tester-solution')) {
      if (it.type === 'question') expect(questionTexte(it, it.question).format).not.toBeNull();
    }
    // Une explication pas à pas : format seulement sur les étapes à action (trou…), « suite » sinon.
    const pourquoi = items('equations-tester-solution').find((i) => i.type === 'explication' && !!i.steps?.length)!;
    if (pourquoi.type !== 'explication') throw new Error('explication attendue');
    const ecrans = explicationTexte(pourquoi);
    pourquoi.steps!.forEach((s, k) => {
      const action = !!s.action && s.action.type !== 'comprends';
      expect(ecrans[k]!.format === null, `étape ${k}`).toBe(!action);
    });
    expect(ecrans.some((e) => e.format === null)).toBe(true);
  });

  it('aucun marqueur de bonne réponse ni explication de choix dans le texte', () => {
    for (const id of tousLesCours()) {
      for (const it of items(id)) {
        if (it.type !== 'question') continue;
        const t = questionTexte(it, it.question).texte;
        expect(t, `${id} ${it.itemId}`).not.toMatch(/bonne réponse|✓|\(correct\)|errorType/i);
        if (it.question.kind === 'choix') for (const o of it.question.options) expect(t).not.toContain(o.why);
      }
    }
  });

  it('les choix sont montrés dans l\'ordre de l\'appli, numérotés à partir de 1', () => {
    const q1 = items('equations-tester-solution')[0]!;
    if (q1.type !== 'question' || q1.question.kind !== 'choix') throw new Error('écran 1 attendu : choix');
    const e = questionTexte(q1, q1.question);
    q1.question.options.forEach((o, i) => expect(e.texte).toContain(`${i + 1}. ${o.label}`));
    expect(e.texte).toContain('ne compte pas dans la note'); // question pour découvrir
    expect(e.format).toMatch(/numéro/);
  });

  it('calculer : l\'équation, la valeur de x et la consigne par lignes', () => {
    const fin = items('equations-tester-solution').find((i) => i.type === 'question' && i.activity === 'fin')!;
    if (fin.type !== 'question') throw new Error();
    const e = questionTexte(fin, fin.question);
    expect(e.texte).toMatch(/x = /);
    expect(e.format).toMatch(/ligne/);
  });

  it('étape à trou : la phrase remplie n\'est pas montrée avant la réponse (l\'appli la remplace par le trou)', () => {
    for (const id of tousLesCours()) {
      for (const it of items(id)) {
        if (it.type !== 'explication' || !it.steps) continue;
        const ecrans = explicationTexte(it);
        it.steps.forEach((s, k) => {
          if (s.action?.type === 'trou' && s.text && s.text !== s.action.open) expect(ecrans[k]!.texte, `${id} ${it.itemId} étape ${k}`).not.toContain(s.text);
        });
      }
    }
  });

  it('kind inconnu : erreur qui nomme le kind', () => {
    const it = items('equations-tester-solution')[0]!;
    if (it.type !== 'question') throw new Error();
    expect(() => questionTexte(it, { kind: 'zzz' } as unknown as Question)).toThrow(/zzz/);
  });
});
