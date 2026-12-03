import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { ESSAIS, MODULES, getCourse, type Question } from '@pom/engine';
import { accounts } from './accounts';
import { login, runCourse, type RunOptions } from './driver';

/**
 * Parcours automatiques d'un cours, pour juger sa qualité (cours écrit par une autre IA ou un autre prompt).
 * Quatre profils jouent le cours en entier dans l'appli :
 *   - jamais   : l'élève qui ne se trompe jamais (le cours doit finir « validé ») ;
 *   - moitie   : l'élève qui se trompe une fois sur deux (leçon et exercices de fin) ;
 *   - toujours : l'élève qui se trompe à chaque fois (mauvais toucher, mauvaise réponse ; le cours ne doit pas être validé) ;
 *   - prof     : joue juste et contrôle chaque écran (débordement, défilement, longueur, place de la bonne réponse).
 * PARCOURS_COURSES : cours (identifiant, numéro, morceau du titre, `tous`), séparés par des virgules.
 * PARCOURS_PROFILS : profils (défaut : les quatre). PARCOURS_DIR : dossier du rapport (défaut : parcours/).
 * Rapport : <dossier>/<cours>.md, un paragraphe par profil (résultat, messages d'erreur vus, problèmes relevés).
 * Le test échoue (pull request en rouge) si : le parcours s'interrompt, le cours n'est pas validé sans erreur, il l'est en se trompant
 * toujours, ou un écran déborde en largeur. Défilement, longueur et place de la bonne réponse : remarques du rapport seulement.
 *   PARCOURS_COURSES=equations-diviser npx playwright test e2e/parcours.spec.ts --trace off
 */
type Profil = 'jamais' | 'moitie' | 'toujours' | 'prof';
const PROFILS: Profil[] = ['jamais', 'moitie', 'toujours', 'prof'];
const NOMS: Record<Profil, string> = {
  jamais: 'Élève qui ne se trompe jamais',
  moitie: 'Élève qui se trompe une fois sur deux',
  toujours: 'Élève qui se trompe toujours',
  prof: 'Prof (contrôle de chaque écran)',
};

const KNOWN = [...MODULES, ESSAIS].flatMap((m) => m.courseIds);
const plain = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
function resolve(word: string): string[] {
  const w = plain(word);
  if (!w) return [];
  if (w === 'tous') return KNOWN;
  if (KNOWN.includes(w)) return [w];
  if (/^\d+$/.test(w)) return MODULES.flatMap((m) => m.courseIds).filter((id) => getCourse(id).order === Number(w));
  return KNOWN.filter((id) => id.includes(w) || plain(getCourse(id).title).includes(w));
}
const IDS = [...new Set((process.env.PARCOURS_COURSES ?? '').split(',').flatMap(resolve))];
const ASKED = (process.env.PARCOURS_PROFILS ?? PROFILS.join(',')).split(',').map((p) => p.trim()) as Profil[];
const DIR = process.env.PARCOURS_DIR ?? 'parcours';
if (process.env.PARCOURS_COURSES?.trim() && IDS.length === 0) throw new Error(`Aucun cours ne correspond à « ${process.env.PARCOURS_COURSES} ».`);

/** Ce que chaque profil fait exprès de travers. */
const OPTIONS: Record<Profil, RunOptions> = {
  jamais: {},
  moitie: { wrongAnswers: Array.from({ length: 100 }, (_, i) => 2 * i + 1), wrongFin: (n) => n % 2 === 1 },
  toujours: { wrongAnswers: Array.from({ length: 200 }, (_, i) => i + 1), wrongTaps: true, failAllFin: true },
  prof: {},
};

interface Mesure {
  ecran: string;
  /** Hauteur du contenu au-delà de l'écran (px) : ce qu'il faut faire défiler. */
  depasse: number;
  largeur: number;
  mots: number;
}
/** Mesure l'écran : débordement en largeur, défilement (page ou zone qui défile), nombre de mots. */
const mesurer = (page: Page, ecran: string): Promise<Mesure> =>
  page.evaluate((ecran) => {
    let m = document.scrollingElement!.scrollHeight - innerHeight;
    for (const e of Array.from(document.querySelectorAll('main *'))) {
      const o = getComputedStyle(e).overflowY;
      if ((o === 'auto' || o === 'scroll') && e.scrollHeight - e.clientHeight > m) m = e.scrollHeight - e.clientHeight;
    }
    const main = document.querySelector('main');
    const texte = (main?.innerText ?? '').replace(/\s+/g, ' ');
    return { ecran, depasse: Math.max(0, m), largeur: document.documentElement.scrollWidth - innerWidth, mots: texte.split(' ').filter((w) => /\p{L}/u.test(w)).length };
  }, ecran);

/** Le message d'un retour à l'écran (titre et explication), sur une ligne. */
const retour = (page: Page): Promise<string> =>
  page.evaluate(() => {
    const box = document.querySelector('.feedback .alert:not(.alert--success)');
    if (!box) return '';
    const copy = box.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('.katex-mathml').forEach((m) => m.remove()); // les formules : leur texte lisible seulement
    return [...copy.children].map((c) => c.textContent).join(' ').replace(/\s+/g, ' ').trim(); // titre, puis message
  });
/** Les messages vus, un par ligne ; le même message répété est compté (« ×3 »). */
const regrouper = (messages: { ou: string; texte: string }[]): string[] => {
  const vus = new Map<string, string[]>();
  for (const m of messages) vus.set(m.texte, [...(vus.get(m.texte) ?? []), m.ou]);
  return [...vus].map(([texte, ou]) => `- ${ou.length > 1 ? `×${ou.length} (${ou.join(', ')})` : ou[0]} : ${texte}`);
};
/** Le titre de l'écran de résultat dit-il « validé » (et pas « pas encore validé ») ? */
const valide = (resultat: string): boolean => /validé/.test(resultat) && !/\b(pas|non)\b/.test(resultat);

/** Ajoute le paragraphe d'un profil au rapport du cours. Les paragraphes sont gardés à côté (.<cours>.json) : Playwright relance son processus après un échec, et un profil rejoué remplace l'ancien. */
function ecrireRapport(id: string, profil: Profil, texte: string): void {
  mkdirSync(DIR, { recursive: true });
  const store = join(DIR, `.${id}.json`);
  const parts = (existsSync(store) ? JSON.parse(readFileSync(store, 'utf8')) : {}) as Partial<Record<Profil, string>>;
  parts[profil] = texte;
  writeFileSync(store, JSON.stringify(parts));
  const md = [`# Parcours automatiques : ${getCourse(id).title} (\`${id}\`)`, '', 'Généré par `e2e/parcours.spec.ts`.', ''];
  for (const p of PROFILS) if (parts[p]) md.push(parts[p]!, '');
  writeFileSync(join(DIR, `${id}.md`), md.join('\n'));
}

/** Place de la bonne réponse dans les questions à choix de la définition du cours (un cours où elle est presque toujours la même se devine). */
function placesBonnesReponses(id: string): number[] {
  const out: number[] = [];
  const q = (x: Question) => {
    if (x.kind === 'choix' || x.kind === 'qcm') out.push(x.correctIndex + 1);
  };
  for (const p of getCourse(id).parts) {
    if (p.type === 'question') q(p.question);
    if (p.type === 'pratique') p.questions.forEach((x) => q(x.question));
  }
  return out;
}

test.describe('Parcours automatiques', () => {
  test.setTimeout(600_000);
  test.use({ actionTimeout: 20_000, navigationTimeout: 30_000 }); // un écran bloqué : l'échec dit où, sans attendre 10 minutes
  for (const id of IDS) {
    for (const profil of ASKED.filter((p) => PROFILS.includes(p))) {
      test(`${NOMS[profil]} : ${getCourse(id).title} (${id})`, async ({ page }) => {
        const messages: { ou: string; texte: string }[] = [];
        let fin = 0;
        const mesures: Mesure[] = [];
        let echec = '';
        let resultat = '';
        let lastAt = '';
        await login(page, accounts().parcours[profil].code);
        await page.goto(`/#/cours/${id}`, { waitUntil: 'domcontentloaded' });
        try {
          await runCourse(page, id, {
            ...OPTIONS[profil],
            onScreen: async (p, at) => {
              // le retour garde le nom de l'écran qui l'a amené
              if (at.type === 'retour') {
                const t = await retour(p);
                if (t) messages.push({ ou: lastAt, texte: t });
              } else lastAt = at.type === 'fin' ? `exercice de fin ${++fin}` : `écran ${at.part + 1}${at.step === null ? '' : `, étape ${at.step + 1}`}`;
              if (profil === 'prof') {
                await p.waitForTimeout(400);
                mesures.push(await mesurer(p, at.type === 'retour' ? `${lastAt} (retour)` : lastAt));
              }
            },
          });
          resultat = ((await page.getByRole('heading', { level: 1 }).first().textContent()) ?? '').trim();
        } catch (e) {
          // le message de l'étape qui bloque, sans la couleur ni l'appel complet
          const msg = String(e instanceof Error ? e.message : e).replace(/\u001b\[[0-9;]*m/g, '').split('\n').map((l) => l.trim()).filter(Boolean);
          echec = `${lastAt} : ${msg.slice(0, 4).join(' — ')}`;
        }

        const bloquants: string[] = []; // ce qui met la pull request en rouge (le reste : remarques du rapport)
        const lignes = [`## ${NOMS[profil]}`, '', `Joué le ${new Date().toISOString().slice(0, 16).replace('T', ' à ')} (UTC).`, ''];
        lignes.push(echec ? `**Parcours interrompu** (${echec}).` : `Résultat : **${resultat}**.`);
        if (profil === 'jamais' && !echec && !valide(resultat)) bloquants.push('sans aucune erreur, le cours devrait être validé');
        if (profil === 'toujours' && !echec && valide(resultat)) bloquants.push('en se trompant toujours, le cours ne devrait pas être validé');
        if (profil !== 'jamais' && profil !== 'prof') {
          lignes.push('', `Messages d'erreur vus (${messages.length}) :`, '', ...(messages.length ? regrouper(messages) : ['- aucun']));
        }
        if (profil === 'prof') {
          const longs = mesures.filter((m) => m.depasse > 40);
          const larges = mesures.filter((m) => m.largeur > 0);
          const bavards = mesures.filter((m) => m.mots > 90);
          const places = placesBonnesReponses(id);
          const memePlace = places.length >= 3 && new Set(places).size === 1;
          if (larges.length) bloquants.push('un écran déborde en largeur');
          lignes.push('', `Écrans contrôlés : ${mesures.length}.`, '');
          lignes.push(`- Débordement en largeur : ${larges.length ? larges.map((m) => `${m.ecran} (${m.largeur} px)`).join(' ; ') : 'aucun'}.`);
          lignes.push(`- Écrans à faire défiler (plus de 40 px) : ${longs.length ? longs.map((m) => `${m.ecran} (${m.depasse} px)`).join(' ; ') : 'aucun'}.`);
          lignes.push(`- Écrans chargés (plus de 90 mots) : ${bavards.length ? bavards.map((m) => `${m.ecran} (${m.mots} mots)`).join(' ; ') : 'aucun'}.`);
          lignes.push(`- Place de la bonne réponse dans les choix : ${places.length ? places.join(', ') : 'pas de question à choix'}${memePlace ? ' — **toujours la même : elle se devine**' : ''}.`);
        }
        for (const b of bloquants) lignes.splice(5, 0, '', `**Problème :** ${b}.`);
        ecrireRapport(id, profil, lignes.join('\n'));
        expect(echec, 'le parcours doit aller jusqu’au bout').toBe('');
        expect(bloquants, 'problèmes du parcours').toEqual([]);
      });
    }
  }
});
