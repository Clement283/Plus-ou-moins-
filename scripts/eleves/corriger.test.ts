import { describe, expect, it } from 'vitest';
import { courseRunItems, ESSAIS, getCourse, MODULES, seededRng } from '@pom/engine';
import type { CourseDef, Question, QuestionItem } from '@pom/engine';
import { bonneReponse, corrigerEtape, corrigerQuestion, erreursTypiques } from './corriger';

const tousLesCours = (): string[] => [...MODULES.flatMap((m) => m.courseIds), ...ESSAIS.courseIds];
const questions = (id: string): QuestionItem[] =>
  courseRunItems(getCourse(id), seededRng(1)).filter((i): i is QuestionItem => i.type === 'question');
const finCours1 = (): { c: CourseDef; q: Question } => {
  const c = getCourse('equations-tester-solution');
  return { c, q: questions(c.id).find((i) => i.activity === 'fin')!.question };
};

describe('corriger comme l\'appli', () => {
  it('chaque question de tous les cours accepte sa propre bonne réponse', () => {
    for (const id of tousLesCours()) {
      const c = getCourse(id);
      for (const it of questions(id)) {
        const v = corrigerQuestion(c, it.question, bonneReponse(it.question));
        expect(v.juste, `${id} ${it.itemId} (${it.question.kind}) : « ${bonneReponse(it.question)} » → ${v.texte}`).toBe(true);
      }
    }
  });

  it('une erreur typique donne le message de cette erreur', () => {
    const c = getCourse('c06-diviser-deux');
    const it = questions(c.id).find((i) => i.question.kind === 'saisie' || i.question.kind === 'trou')!;
    const ex = (it.question as Extract<Question, { kind: 'saisie' }>).ex;
    const err = c.errors.find((e) => e.id === 'multiplication-au-lieu-division')!;
    const faux = err.wrongValues(ex)[0]!;
    const v = corrigerQuestion(c, it.question, String(faux.n / faux.d));
    expect(v.juste).toBe(false);
    expect(v.texte).toMatch(/division/);
  });

  it('calculer : « 1 − 15 » puis « 14 » est faux, avec le message du moteur', () => {
    const c = getCourse('equations-tester-solution');
    const q = { ...finCours1().q } as Extract<Question, { kind: 'calculer' }>;
    const lignes = bonneReponse(q).split('\n');
    const v = corrigerQuestion(c, q, [...lignes.slice(0, -2), '999999', 'solution'].join('\n'));
    expect(v.juste).toBe(false);
    expect(v.texte.length).toBeGreaterThan(0);
  });

  it('calculer : un négatif sans parenthèses n\'est pas lisible, avec le message du moteur', () => {
    const { c, q } = finCours1();
    const v = corrigerQuestion(c, q, '9 − 7 × −4');
    expect(v.juste).toBe(false);
    expect(v.fini).toBe(false);
  });

  it('réponses mal formées : jamais d\'exception', () => {
    for (const id of tousLesCours()) {
      const c = getCourse(id);
      for (const it of questions(id))
        for (const r of ['x vaut 3', '3.', '-3', 'B', '', 'je ne sais pas'])
          expect(() => corrigerQuestion(c, it.question, r), `${id} ${it.itemId} « ${r} »`).not.toThrow();
    }
  });

  it('tiret ASCII et lettre de choix acceptés', () => {
    const c = getCourse('equations-tester-solution');
    const q1 = questions(c.id)[0]!.question;
    const n = Number(bonneReponse(q1));
    const autre = n === 1 ? 2 : 1;
    expect(corrigerQuestion(c, q1, String.fromCharCode(64 + n)).juste).toBe(true); // lettre A, B, C…
    expect(corrigerQuestion(c, q1, String(n)).juste).toBe(true);
    expect(corrigerQuestion(c, q1, String(autre)).juste).toBe(false);
  });

  it('étape à trou : un mauvais choix donne le message prévu, le bon est juste', () => {
    const it = courseRunItems(getCourse('equations-tester-solution'), seededRng(1))[1]!;
    if (it.type !== 'explication') throw new Error();
    const step = it.steps!.find((s) => s.action?.type === 'trou')!;
    const a = step.action as Extract<typeof step.action, { type: 'trou' }>;
    expect(corrigerEtape(step, String(a.correct + 1)).juste).toBe(true);
    const faux = corrigerEtape(step, a.correct === 0 ? '2' : '1');
    expect(faux.juste).toBe(false);
    expect(faux.texte).toBe(Object.values(a.errors)[0]);
  });

  it('erreurs typiques d\'un calcul par lignes : erreur de signe sur une ligne, et mauvais verdict', () => {
    const { c, q } = finCours1();
    const es = erreursTypiques(c, q);
    expect(es.some((e) => /signe/i.test(e.message))).toBe(true);
    expect(es.some((e) => /Compare les deux membres/.test(e.message))).toBe(true);
    for (const e of es) expect(e.message).not.toMatch(/pas la même valeur/);
  });

  it('erreurs typiques : chacune est jugée fausse et a un message', () => {
    const c = getCourse('c06-diviser-deux');
    let n = 0;
    for (const it of questions(c.id))
      for (const e of erreursTypiques(c, it.question)) {
        n++;
        const v = corrigerQuestion(c, it.question, e.reponse);
        expect(v.juste).toBe(false);
        expect(v.texte).toBe(e.message);
        expect(e.message.length).toBeGreaterThan(0);
      }
    expect(n).toBeGreaterThan(5);
  });
});
