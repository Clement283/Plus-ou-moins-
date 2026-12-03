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
    const pourquoi = items('equations-tester-solution')[1]!;
    if (pourquoi.type !== 'explication') throw new Error('écran 2 attendu : explication');
    const ecrans = explicationTexte(pourquoi);
    expect(ecrans[0]!.format).toBeNull(); // « Une équation est une question… » : Suite
    expect(ecrans[1]!.format).not.toBeNull(); // le trou « la balance est [ ? ] »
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
    expect(e.texte).toContain('1. Oui, les deux côtés donnent 7');
    expect(e.texte).toContain('3. Non, parce que 3 n’est pas 7');
    expect(e.texte).toContain('Une équation pose une question');
    expect(e.texte).toContain('ne compte pas dans la note');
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
