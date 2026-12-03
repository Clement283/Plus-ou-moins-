import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { commande } from './cli';

describe('commandes des élèves IA', () => {
  it('preparer crée les connaissances, les sessions et les mesures', () => {
    const d = mkdtempSync(join(tmpdir(), 'eleves-'));
    commande(['preparer', 'equations-tester-solution', '--dossier', d, '--graine', '2']);
    for (const p of ['fort', 'moyen', 'faible'])
      for (const f of [`connaissances-${p}.md`, `oublies-${p}.md`, `session-${p}.json`]) expect(existsSync(join(d, f)), f).toBe(true);
    const m = JSON.parse(readFileSync(join(d, 'mesures.json'), 'utf8'));
    expect(m.cours.questions).toBeGreaterThan(0);
    expect(m.moyenne.questions).toBeGreaterThan(0);
    expect(JSON.parse(readFileSync(join(d, 'session-moyen.json'), 'utf8'))).toEqual({ courseId: 'equations-tester-solution', graine: 2, journal: [] });
  });

  it('pas ajoute la réponse au journal et affiche le retour puis l\'écran suivant', () => {
    const d = mkdtempSync(join(tmpdir(), 'eleves-'));
    commande(['preparer', 'equations-tester-solution', '--dossier', d]);
    const premier = commande(['pas', '--dossier', d, '--profil', 'faible']);
    expect(premier).toMatch(/^Écran 1/);
    expect(premier).toMatch(/Réponds : /);
    const deux = commande(['pas', '--dossier', d, '--profil', 'faible', '--reponse', 'je ne sais pas']);
    expect(deux).toMatch(/Retour de l'appli :\nJe ne peux pas lire/); // la 1re question n'avance pas
    expect(JSON.parse(readFileSync(join(d, 'session-faible.json'), 'utf8')).journal).toEqual(['je ne sais pas']);
  });

  it('messages liste les erreurs typiques avec leur message', () => {
    const d = mkdtempSync(join(tmpdir(), 'eleves-'));
    const t = commande(['messages', '--dossier', d, 'c06-diviser-deux']);
    expect(t).toMatch(/division/);
    expect(existsSync(join(d, 'messages.md'))).toBe(true);
  });

  it('cours écrit le cours en texte, joué avec les bonnes réponses, pour le prof', () => {
    const d = mkdtempSync(join(tmpdir(), 'eleves-'));
    commande(['cours', '--dossier', d, 'equations-tester-solution']);
    const t = readFileSync(join(d, 'cours.md'), 'utf8');
    expect(t).toMatch(/## Écran 1 /);
    expect(t).toMatch(/Bonne réponse : /);
    expect(t).not.toMatch(/Je ne peux pas lire/);
  });
});
