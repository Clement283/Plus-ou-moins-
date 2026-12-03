/**
 * Élèves IA : un écran de l'appli écrit en texte, tel que l'élève le voit, sans jamais la bonne réponse.
 * L'ordre des choix est celui de l'appli (la question telle que le déroulé la donne : mélangée seulement quand elle revient).
 */
import { promptOf } from '@pom/engine';
import type { EtapeStep, ExplanationItem, LessonBlock, PartTexts, Question, QuestionItem, Scene } from '@pom/engine';

export interface EcranTexte {
  titre: string;
  texte: string;
  /** Comment répondre ; null = écran sans question (« suite »). */
  format: string | null;
}

/** LaTeX simple → texte lisible (« − » U+2212, ×, ÷, fractions entre parenthèses). */
export function latexTexte(l: string): string {
  let s = l;
  for (let k = 0; k < 4; k++) s = s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)');
  return s
    .replace(/\\quad|\\qquad|\\,|\\;|\\!|~/g, ' ')
    .replace(/\\times/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\cdot/g, '·')
    .replace(/\\(leqslant|leq|le)\b/g, '⩽')
    .replace(/\\(geqslant|geq|ge)\b/g, '⩾')
    .replace(/\\neq|\\ne\b/g, '≠')
    .replace(/\\cup/g, '∪')
    .replace(/\\infty/g, '∞')
    .replace(/\\in\b/g, '∈')
    .replace(/\\(left|right)/g, '')
    .replace(/\\(text|mathrm|textbf|mathbf|color\{[^}]*\})\{([^{}]*)\}/g, '$2')
    .replace(/\\(square|Box)/g, '…')
    .replace(/\\\\/g, ' / ')
    .replace(/[{}]/g, '')
    .replace(/(^|[^\w])-/g, '$1−')
    .replace(/(\d|\)|x)-/g, '$1 − ')
    .replace(/\s+/g, ' ')
    .trim();
}

const gras = (t: string): string => t; // le **gras** reste tel quel : l'élève est prévenu que ** ** = gras

export function blocTexte(b: LessonBlock): string {
  switch (b.t) {
    case 'text':
      return gras(b.text) + (b.note ? `\n(${b.note})` : '');
    case 'heading':
      return `### ${b.text}`;
    case 'math':
      return `[Affiché : ${latexTexte(b.latex)}]`;
    case 'number-line':
      return `[Droite graduée de ${b.from} à ${b.to} : ${b.jumps.map((j) => `saut de ${j.by > 0 ? '+' : ''}${j.by} depuis ${j.from}`).join(', ')}]`;
    case 'anim':
      return `[Animation : ${b.name}]`;
  }
}

function sceneTexte(s: Scene | undefined): string | null {
  if (!s) return null;
  const parts: string[] = [];
  const calcs = s.calcs.map((c) => {
    const t = c.tokens.map((k) => (k.hl ? `«${k.t}»` : k.t)).join('');
    return [c.tag, latexTexte(t), c.label ? `(${c.label})` : ''].filter(Boolean).join(' ');
  });
  if (calcs.length) parts.push(calcs.join(' / '));
  if (s.line) parts.push(`droite graduée de ${s.line.from} à ${s.line.to}${s.line.jumps.length ? ` (${s.line.jumps.map((j) => `saut de ${j.by > 0 ? '+' : ''}${j.by} depuis ${j.from}`).join(', ')})` : ''}`);
  if (s.interval) parts.push(`intervalle dessiné sur une droite`);
  if (s.table) parts.push(`tableau de signes de ${s.table.factors.length} facteur(s)`);
  if (s.caption) parts.push(s.caption);
  return parts.length ? `[Affiché : ${parts.join(' ; ')}${parts.some((p) => p.includes('«')) ? ' — « » = surligné' : ''}]` : null;
}

function textesAvant(t: PartTexts | undefined): string[] {
  if (!t) return [];
  const out: string[] = [];
  if (t.subtitle) out.push(t.subtitle);
  for (const p of t.intro ?? []) out.push(p);
  if (t.mention) out.push(`*${t.mention}*`);
  return out;
}

export function etapeTexte(step: EtapeStep): EcranTexte {
  const lignes: string[] = [];
  const sc = sceneTexte(step.scene);
  if (sc) lignes.push(sc);
  // Étape à trou : l'appli remplace la phrase par `open` ; la phrase remplie n'apparaît qu'après la bonne réponse (voir `apresEtape`).
  if (step.text && step.action?.type !== 'trou') lignes.push(step.text);
  if (step.rule) lignes.push(`**Règle ${step.rule.n} — ${step.rule.text.replace(/\*\*/g, '')}**`);
  for (const r of step.recap ?? []) lignes.push(`${r.title} : juste « ${r.ok} », faux « ${r.ko} »`);
  const a = step.action;
  let format: string | null = null;
  if (a && a.type !== 'comprends') {
    if (a.type === 'trou') {
      lignes.push(`Complète : « ${a.open} »`, ...a.choices.map((c, i) => `${i + 1}. ${c}`));
      format = 'le numéro du choix';
    } else if (a.type === 'graduation') {
      lignes.push(a.consigne);
      format = 'le nombre de la graduation que tu touches';
    } else {
      const calc = step.scene?.calcs[a.calc];
      const toks = calc?.tokens.map((k, i) => `${i + 1}:${k.t}`).join('  ') ?? '';
      lignes.push(a.consigne, `[Morceaux numérotés : ${toks}]`);
      format = a.type === 'morceau' ? 'les numéros des morceaux que tu touches, séparés par des virgules' : 'le numéro de l’espace où tu touches (0 = avant le 1er morceau)';
    }
  }
  if (step.after && !a) {
    const af = sceneTexte(step.after);
    if (af) lignes.push(af);
  }
  return { titre: '', texte: lignes.join('\n'), format };
}

/** Ce que l'appli montre une fois l'action de l'étape réussie : la phrase remplie et la scène `after`. */
export function apresEtape(step: EtapeStep): string | null {
  const lignes = [step.action?.type === 'trou' ? step.text : null, sceneTexte(step.after)].filter((x): x is string => !!x);
  return lignes.length ? lignes.join('\n') : null;
}

export function explicationTexte(item: ExplanationItem): EcranTexte[] {
  const titre = item.texts?.title ?? '';
  const avant = textesAvant(item.texts);
  if (item.steps && item.steps.length) {
    return item.steps.map((s, i) => {
      const e = etapeTexte(s);
      return { ...e, titre, texte: (i === 0 && avant.length ? avant.join('\n') + '\n' : '') + e.texte };
    });
  }
  if (item.autres) {
    const a = item.autres;
    const lignes = [...avant];
    if (a.recap) lignes.push(`${a.recap.title}`, ...a.recap.rules.map((r) => `- ${r.title} : juste « ${r.ok} », faux « ${r.ko} »`), a.recap.sentence);
    lignes.push(a.intro, ...a.techniques.map((t) => `- **${t.name}** — quand : ${t.quand} ; exemple : ${latexTexte(t.example)} ; comment : ${t.how}`));
    return [{ titre: a.title || titre, texte: lignes.join('\n'), format: null }];
  }
  return [{ titre, texte: [...avant, ...item.blocks.map(blocTexte)].join('\n'), format: null }];
}

const choixNumerotes = (labels: string[]): string[] => labels.map((l, i) => `${i + 1}. ${l}`);

/** Le texte affiché après la réponse (outro de l'écran), à donner avec le retour, jamais avant. */
export function apresReponse(item: QuestionItem): string | null {
  const t = item.texts;
  const lignes = [...(t?.outro ?? []), ...(t?.outroRule ? [`**Règle ${t.outroRule.n} — ${t.outroRule.text.replace(/\*\*/g, '')}**`] : [])];
  return lignes.length ? lignes.join('\n') : null;
}

export function questionTexte(item: QuestionItem, q: Question): EcranTexte {
  const t = item.texts;
  const lignes = textesAvant(t);
  const consigne = (def: string): string => t?.consigne ?? def;
  let format: string;
  switch (q.kind) {
    case 'saisie':
      lignes.push(consigne('Calcule.'), `[Affiché : ${latexTexte(q.promptLatex)}]`);
      format = 'un nombre';
      break;
    case 'trou':
      lignes.push(consigne('Trouve le nombre qui manque.'), `[Affiché : ${latexTexte(q.promptLatex)}]`);
      format = 'le nombre qui manque';
      break;
    case 'droite':
      lignes.push(consigne('Calcule avec la droite graduée.'), `[Affiché : ${latexTexte(q.promptLatex)} ; droite graduée de ${q.line.from} à ${q.line.to}]`);
      format = 'le nombre où tu arrives';
      break;
    case 'choix':
      if (q.calcLatex) lignes.push(`[Affiché : ${latexTexte(q.calcLatex)}]`);
      lignes.push(q.prompt, ...choixNumerotes(q.options.map((o) => o.label)));
      format = 'le numéro du choix';
      break;
    case 'qcm':
      lignes.push(consigne('Choisis le bon résultat.'), `[Affiché : ${latexTexte(promptOf(q))}]`, ...choixNumerotes(q.choices.map((c) => latexTexte(c.latex))));
      format = 'le numéro du choix';
      break;
    case 'vraifaux':
      lignes.push(consigne('Vrai ou faux ?'), `[Affiché : ${latexTexte(promptOf(q))}]`);
      format = '« vrai » ou « faux »';
      break;
    case 'erreur':
      if (q.shownLatex) lignes.push(`[Affiché : ${latexTexte(q.shownLatex)}]`);
      lignes.push(consigne('Trouve la ligne fausse.'), ...q.lines.map((l, i) => `Ligne ${i + 1} : ${latexTexte(l)}`));
      format = 'le numéro de la ligne fausse, ou « tout est juste »';
      break;
    case 'reecrire':
      lignes.push(consigne('Réécris ce calcul.'), `[Affiché : ${latexTexte(q.givenLatex)}]`);
      format = 'le calcul réécrit';
      break;
    case 'ordre':
      lignes.push(consigne('Remets les étiquettes dans l’ordre.'), `[Affiché : ${latexTexte(promptOf(q))}]`, ...q.tiles.map((x, i) => `Étiquette ${i + 1} : ${latexTexte(x.latex)}`));
      format = 'les numéros des étiquettes dans l’ordre, séparés par des virgules';
      break;
    case 'paires':
      lignes.push(consigne('Relie chaque calcul à son résultat.'), ...q.left.map((l, i) => `${i + 1}. ${latexTexte(l)}`), ...q.right.map((r, i) => `${String.fromCharCode(65 + i)}. ${latexTexte(r.latex)}`));
      format = 'les paires, par exemple « 1-B, 2-A, 3-D, 4-C »';
      break;
    case 'classer':
      lignes.push(consigne('Classe chaque calcul.'), `Classes : ${q.classes.map((c) => c.label).join(' ; ')}`, ...q.exs.map((ex, i) => `${i + 1}. ${latexTexte(promptOf({ kind: 'ordre', ex, tiles: [], solution: [] }))}`));
      format = 'pour chaque calcul, sa classe, une par ligne, dans l’ordre';
      break;
    case 'calculer':
      lignes.push(consigne('Calcule le membre de gauche, ligne par ligne.'), `[Affiché : ${latexTexte(q.eqLatex)}   pour x = ${q.xValue}]`);
      lignes.push('Écris tes lignes (la 1re : remplace x), une opération par ligne, jusqu’à un seul nombre. Quand tu arrives à un seul nombre, l’appli affiche la valeur des deux membres et demande : est-ce une solution ?');
      format = 'tes lignes de calcul, une par ligne, puis une dernière ligne « solution » ou « pas solution »';
      break;
    case 'resoudre':
      // Même consigne que l'appli (Resoudre.tsx) : équation ou inéquation selon le signe de départ.
      lignes.push(consigne(q.consigne ?? `Résous ${q.start.rel !== '=' ? 'cette inéquation' : 'cette équation'} : écris chaque ligne, jusqu'à avoir x tout seul.`), `[Affiché : ${latexTexte(promptOf(q))}]`);
      format = 'tes lignes de résolution (une par ligne), jusqu’à avoir x tout seul';
      break;
    case 'intervalle':
      if (q.table) lignes.push(`[Affiché : tableau de signes de ${latexTexte(q.table.promptLatex)}]`);
      lignes.push(consigne('Écris l’ensemble des solutions sous forme d’intervalle.'), `[Affiché : ${latexTexte(q.promptLatex)}]`);
      format = q.flip ? 'le bon symbole (<, >, ⩽ ou ⩾), puis l’intervalle, par exemple « ]−∞ ; 3[ »' : 'l’intervalle, par exemple « ]−∞ ; 3[ » (ou deux intervalles reliés par ∪)';
      break;
    case 'tableau':
      lignes.push(consigne('Complète le tableau de signes.'), `[Affiché : ${latexTexte(q.promptLatex)}]`);
      format = [q.ask.valeurs ? 'ligne 1 : les valeurs où un facteur s’annule, dans l’ordre, séparées par « ; »' : null, q.ask.lignes ? 'ligne 2 : le facteur de chaque ligne du tableau (la dernière : l’expression en entier), séparés par « ; »' : null, 'puis une ligne de signes par ligne du tableau, par exemple « − 0 + »'].filter(Boolean).join(' ; ');
      break;
    case 'solutions':
      lignes.push(consigne('Trouve les solutions.'), `[Affiché : ${latexTexte(q.promptLatex)}]`);
      format = 'les solutions séparées par « ; »';
      break;
    default:
      throw new Error(`rendu : type de question non géré « ${(q as { kind: string }).kind} »`);
  }
  return { titre: t?.title ?? '', texte: lignes.join('\n'), format };
}
