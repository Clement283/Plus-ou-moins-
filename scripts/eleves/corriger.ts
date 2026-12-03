/**
 * Élèves IA : corriger la réponse d'un élève (du texte) comme l'appli, avec la correction du moteur.
 * Le texte rendu (`texte`) est celui que l'appli affiche : message de l'erreur, ou retour de la ligne.
 */
import {
  checkAnswer,
  courseCalcLines,
  courseMethod,
  feedbackFor,
  feedbackText,
  intervalText,
  judgeLabels,
  judgeSigns,
  judgeTypedCalcLine,
  judgeTypedLine,
  judgeValues,
  pressKey,
  emptyRaw,
  ratToString,
  tableauSolution,
} from '@pom/engine';
import type { Answer, CourseDef, Equation, EtapeStep, IntervalInput, Key, Outcome, Question, Rational, TableErrorId } from '@pom/engine';
import { latexTexte } from './rendu';

export interface Verdict {
  /** La réponse a pu être lue (sinon : « Je ne peux pas lire ta réponse », l'élève réessaie). */
  lisible: boolean;
  juste: boolean;
  /** La question est terminée (calcul ou résolution allés au bout, verdict donné) ; false : l'élève continue ou corrige. */
  fini: boolean;
  /** Ce que l'appli affiche. */
  texte: string;
  outcome: Outcome | null;
}

const ILLISIBLE: Verdict = { lisible: false, juste: false, fini: false, texte: 'Je ne peux pas lire ta réponse : écris-la comme demandé.', outcome: null };

const norm = (s: string): string => s.replace(/[-–]/g, '−').replace(/\s+/g, ' ').trim();
const nombreTexte = (r: Rational): string => ratToString(r).replace(/-/g, '−');
const lignesDe = (s: string): string[] => s.split(/\r?\n/).map((l) => l.trim()).filter((l) => l !== '');

/** « 3 », « −3 », « x = −3 », « 3/4 », « 2,5 » → le nombre en texte normalisé, ou null. */
function lireNombre(s: string): string | null {
  const t = norm(s).replace(/^x\s*=\s*/i, '').replace(/^(la réponse est|c'est|ça fait|résultat\s*:)\s*/i, '').replace(/\.$/, '').replace(',', '.');
  return /^−?\d+(\.\d+)?(\/\d+)?$/.test(t) ? t : null;
}

/** Le nombre tapé au clavier de l'appli (chiffres, −, fraction). */
function versRaw(nombre: string): Answer {
  let raw = emptyRaw();
  const press = (k: Key): void => {
    raw = pressKey(raw, k);
  };
  const [num, den] = nombre.split('/');
  for (const ch of num!) press(ch === '−' ? 'minus' : (`digit:${ch}` as Key));
  if (den !== undefined) {
    press('frac');
    for (const ch of den) press(`digit:${ch}` as Key);
  }
  return { raw };
}

/** « 2 », « B », « choix 2 », « 2. » → index 0-based, ou null. */
function lireChoix(s: string, n: number): number | null {
  const t = norm(s).replace(/^(choix|réponse|le)\s*/i, '').replace(/[.)]$/, '');
  const m = /^(\d+)$/.exec(t);
  const i = m ? Number(m[1]) - 1 : /^[A-Za-z]$/.test(t) ? t.toUpperCase().charCodeAt(0) - 65 : -1;
  return i >= 0 && i < n ? i : null;
}

const lireBool = (s: string): boolean | null => (/^vrai\b/i.test(norm(s)) ? true : /^faux\b/i.test(norm(s)) ? false : null);

function lireIntervalle(s: string): IntervalInput | null {
  const m = /^([[\]])\s*(.+?)\s*[;,]\s*(.+?)\s*([[\]])$/.exec(norm(s).replace(/\binf(ini)?\b/gi, '∞'));
  return m ? { left: m[1] as '[' | ']', lo: m[2]!.replace(/^\+/, ''), hi: m[3]!.replace(/^\+/, ''), right: m[4] as '[' | ']' } : null;
}

const SYMBOLES: Record<string, '<' | '<=' | '>' | '>='> = { '<': '<', '>': '>', '<=': '<=', '>=': '>=', '⩽': '<=', '≤': '<=', '⩾': '>=', '≥': '>=' };

/** La réponse d'une question en un coup (pas les calculs par lignes), au format du moteur ; null = illisible. */
export function versReponse(q: Question, reponse: string): Answer | null {
  const r = reponse.trim();
  switch (q.kind) {
    case 'saisie':
    case 'trou': {
      const n = lireNombre(r);
      return n === null ? null : versRaw(n);
    }
    case 'droite': {
      const n = lireNombre(r);
      return n === null || n.includes('/') || n.includes('.') ? null : { point: Number(n.replace('−', '-')) };
    }
    case 'choix': {
      const i = lireChoix(r, q.options.length);
      return i === null ? null : { choice: i };
    }
    case 'qcm': {
      const i = lireChoix(r, q.choices.length);
      return i === null ? null : { choice: i };
    }
    case 'vraifaux': {
      const b = lireBool(r);
      return b === null ? null : { bool: b };
    }
    case 'erreur': {
      if (/tout est (juste|bien)/i.test(r)) return { line: null };
      const i = lireChoix(r.replace(/^ligne\s*/i, ''), q.lines.length);
      return i === null ? null : { line: i };
    }
    case 'reecrire':
      return r === '' ? null : { text: norm(r) };
    case 'ordre': {
      const idx = r.split(/[,;\s]+/).filter(Boolean).map((x) => lireChoix(x, q.tiles.length));
      return idx.length === 0 || idx.some((i) => i === null) ? null : { order: idx.map((i) => q.tiles[i!]!.id) };
    }
    case 'paires': {
      const pairs = [...r.matchAll(/(\d+)\s*[-–→:]\s*([A-Za-z])/g)].map((m) => [Number(m[1]) - 1, m[2]!.toUpperCase().charCodeAt(0) - 65] as [number, number]);
      return pairs.length === 0 ? null : { pairs };
    }
    case 'classer': {
      const ids = lignesDe(r).map((l) => q.classes.find((c) => norm(c.label).toLowerCase() === norm(l).replace(/^\d+[.)]\s*/, '').toLowerCase())?.id);
      return ids.length !== q.exs.length || ids.some((x) => x === undefined) ? null : { classes: ids as string[] };
    }
    case 'intervalle': {
      const ls = lignesDe(r);
      let symbol: string | null = null;
      if (q.flip) {
        symbol = SYMBOLES[norm(ls[0] ?? '').replace(/^x\s*/, '').slice(0, 2).trim()] ?? SYMBOLES[norm(ls[0] ?? '').replace(/^x\s*/, '').charAt(0)] ?? null;
        if (symbol === null) return null;
        ls.shift();
      }
      const [a, b] = (ls.join(' ') || '').split(/\s*[∪U]\s*/);
      const i1 = lireIntervalle(a ?? '');
      const i2 = b === undefined ? null : lireIntervalle(b);
      if (!i1 || (b !== undefined && !i2)) return null;
      return { interval: i1, interval2: i2, symbol, hinted: false };
    }
    case 'solutions': {
      const values = r.split(/\s*[;]\s*|\s+et\s+/).map((v) => lireNombre(v) ?? v.trim()).filter((v) => v !== '');
      return values.length === 0 ? null : { values, hinted: false };
    }
    case 'tableau': {
      const ls = lignesDe(r);
      const errors: TableErrorId[] = [];
      let rowFactors = q.factors;
      if (q.ask.valeurs) {
        const v = judgeValues(q.factors, (ls.shift() ?? '').split(/\s*;\s*/));
        if (!v.ok) errors.push(v.errorId);
      }
      if (q.ask.lignes) {
        const l = judgeLabels(q.op, q.factors, (ls.shift() ?? '').split(/\s*;\s*/));
        if (!l.ok) errors.push(l.errorId);
        else rowFactors = l.rowFactors;
      }
      const grid = ls.map((l) => norm(l).replace(/\|\||∥/g, '‖').split(' '));
      const s = judgeSigns(q.op, rowFactors, grid);
      if (!s.complete) errors.push('case-vide');
      else if (s.first) errors.push(s.first.errorId);
      return { tableau: errors, hinted: false };
    }
    case 'calculer':
    case 'resoudre':
      return null; // ligne par ligne : voir corrigerQuestion
    default:
      throw new Error(`corriger : type de question non géré « ${(q as { kind: string }).kind} »`);
  }
}

/** Calcul par lignes : chaque ligne jugée comme dans l'appli ; on s'arrête à la 1re ligne refusée. */
function corrigerCalculer(course: CourseDef, q: Extract<Question, { kind: 'calculer' }>, reponse: string): Verdict {
  const ls = lignesDe(reponse);
  const verdictLigne = ls.length && /^(pas )?(une )?solution$|^n'est pas (une )?solution$|^est (une )?solution$/i.test(norm(ls.at(-1)!)) ? ls.pop()! : null;
  let prev: string | null = null;
  let final = false;
  const acceptees: string[] = [];
  for (const l of ls) {
    const v = judgeTypedCalcLine(q, prev, l);
    if (v.kind === 'juste') {
      prev = l;
      acceptees.push(l);
      final = v.final;
      continue;
    }
    if (v.kind === 'recopiee' || v.kind === 'plus-longue') continue; // pas comptée, la ligne n'est pas ajoutée
    const texte = `${v.title} ${v.message}`.trim();
    return { lisible: true, juste: false, fini: false, texte, outcome: null };
  }
  if (!final) return { lisible: ls.length > 0, juste: false, fini: false, texte: ls.length ? 'Le calcul n’est pas fini : continue jusqu’à un seul nombre.' : ILLISIBLE.texte, outcome: null };
  const deux = `Le membre de gauche vaut ${nombreTexte(q.value)}, celui de droite ${nombreTexte(q.other)}.`;
  if (verdictLigne === null) return { lisible: true, juste: false, fini: false, texte: `${deux} Est-ce une solution ? Réponds « solution » ou « pas solution ».`, outcome: null };
  const oui = !/pas|n'est/i.test(verdictLigne);
  const a: Answer = { calcLines: acceptees, firstPick: oui, hinted: false };
  const o = checkAnswer(course, q, a);
  const texte = o.correct ? `${deux} ${feedbackText(feedbackFor(course, q, a, o))}` : `${deux} Compare les deux membres. Ils sont ${q.isSolution ? 'égaux' : 'différents'} : ${nombreTexte(q.value)} ${q.isSolution ? '=' : '≠'} ${nombreTexte(q.other)}.`;
  return { lisible: true, juste: o.correct, fini: true, texte, outcome: o };
}

/** Résolution ligne par ligne, comme l'appli. */
function corrigerResoudre(course: CourseDef, q: Extract<Question, { kind: 'resoudre' }>, reponse: string): Verdict {
  const ls = lignesDe(reponse);
  let prev: Equation = q.start;
  const acceptees: string[] = [];
  for (const l of ls) {
    const v = judgeTypedLine(prev, l);
    if (v.kind === 'juste') {
      prev = v.eq;
      acceptees.push(l);
      if (v.final) {
        const a: Answer = { lines: acceptees, hinted: false };
        const o = checkAnswer(course, q, a);
        return { lisible: true, juste: o.correct, fini: true, texte: feedbackText(feedbackFor(course, q, a, o)), outcome: o };
      }
      continue;
    }
    if (v.kind === 'recopiee') continue;
    return { lisible: v.kind !== 'illisible', juste: false, fini: false, texte: `${v.title} ${v.message}`.trim(), outcome: null };
  }
  return { lisible: ls.length > 0, juste: false, fini: false, texte: ls.length ? 'Ce n’est pas fini : continue jusqu’à avoir x tout seul.' : ILLISIBLE.texte, outcome: null };
}

export function corrigerQuestion(course: CourseDef, q: Question, reponse: string): Verdict {
  if (q.kind === 'calculer') return corrigerCalculer(course, q, reponse);
  if (q.kind === 'resoudre') return corrigerResoudre(course, q, reponse);
  const a = versReponse(q, reponse);
  if (a === null) return ILLISIBLE;
  let o: Outcome;
  try {
    o = checkAnswer(course, q, a);
  } catch {
    return ILLISIBLE; // réponse incomplète (paires…) : l'appli ne laisse pas valider
  }
  if (o.unfinished) return { lisible: true, juste: false, fini: false, texte: feedbackText(feedbackFor(course, q, a, o)), outcome: o };
  return { lisible: true, juste: o.correct, fini: true, texte: feedbackText(feedbackFor(course, q, a, o)), outcome: o };
}

/** Une étape à action d'un écran d'explication. */
export function corrigerEtape(step: EtapeStep, reponse: string): Verdict {
  const a = step.action;
  if (!a || a.type === 'comprends') return { lisible: true, juste: true, fini: true, texte: '', outcome: null };
  if (a.type === 'trou') {
    const i = lireChoix(reponse, a.choices.length);
    if (i === null) return ILLISIBLE;
    return i === a.correct ? { lisible: true, juste: true, fini: true, texte: '', outcome: null } : { lisible: true, juste: false, fini: false, texte: a.errors[i] ?? 'Ce n’est pas ça : relis la phrase.', outcome: null };
  }
  const touches = reponse.split(/[,;\s]+/).filter(Boolean).map((x) => Number(lireNombre(x)?.replace('−', '-') ?? NaN));
  if (touches.length === 0 || touches.some((n) => Number.isNaN(n))) return ILLISIBLE;
  const voulu = a.type === 'graduation' ? [a.target] : a.type === 'morceau' ? a.target.map((t) => t + 1) : a.target;
  const pareil = touches.length === voulu.length && touches.every((t) => voulu.includes(t));
  if (pareil) return { lisible: true, juste: true, fini: true, texte: '', outcome: null };
  const vers = a.type === 'morceau' ? touches.map((t) => t - 1) : touches;
  const faute = a.errors.find((f) => f.at.some((x) => vers.includes(x)));
  return { lisible: true, juste: false, fini: false, texte: faute?.message ?? a.fallback, outcome: null };
}

/** La bonne réponse, écrite comme un élève la donnerait (sert aux tests et aux erreurs typiques). */
export function bonneReponse(q: Question): string {
  switch (q.kind) {
    case 'saisie':
      return nombreTexte(q.ex.answer);
    case 'trou':
      return nombreTexte(q.hidden);
    case 'droite':
      return String(q.answer).replace('-', '−');
    case 'choix':
    case 'qcm':
      return String(q.correctIndex + 1);
    case 'vraifaux':
      return q.isTrue ? 'vrai' : 'faux';
    case 'erreur': {
      const l = q.accept ? (q.accept[0] ?? null) : q.wrongLine;
      return l === null ? 'tout est juste' : String(l + 1);
    }
    case 'reecrire':
      return q.expected;
    case 'ordre':
      return q.solution.map((id) => q.tiles.findIndex((t) => t.id === id) + 1).join(', ');
    case 'paires':
      return q.exs.map((ex, i) => `${i + 1}-${String.fromCharCode(65 + q.right.findIndex((r) => r.value.n * ex.answer.d === ex.answer.n * r.value.d))}`).join(', ');
    case 'classer':
      return q.expected.map((id) => q.classes.find((c) => c.id === id)!.label).join('\n');
    case 'calculer':
      return [...courseCalcLines(q).map(latexTexte), q.isSolution ? 'solution' : 'pas solution'].join('\n');
    case 'resoudre':
      return courseMethod(q.start).map((s) => latexTexte(s.latex)).join('\n');
    case 'intervalle': {
      const sym = q.flip ? `${{ '<': '<', '<=': '⩽', '>': '>', '>=': '⩾' }[q.flip.answer]}\n` : '';
      return sym + [q.expected, q.expected2].filter((x) => x !== undefined).map((iv) => intervalText(iv!).replace(' , ', ' ; ')).join(' ∪ ');
    }
    case 'solutions':
      return q.roots.map(nombreTexte).join(' ; ');
    case 'tableau': {
      const s = tableauSolution(q);
      return [q.ask.valeurs ? s.roots.join(' ; ') : null, q.ask.lignes ? s.labels.join(' ; ') : null, ...s.grid.map((row) => row.join(' '))].filter((x) => x !== null).join('\n');
    }
    default:
      throw new Error(`corriger : type de question non géré « ${(q as { kind: string }).kind} »`);
  }
}

/**
 * Les erreurs typiques connues d'une question, avec le message que l'appli affiche : réponses fausses des erreurs du cours
 * (`wrongValues`) pour les questions à un nombre, mauvais choix pour les questions à choix.
 */
export function erreursTypiques(course: CourseDef, q: Question): { reponse: string; message: string }[] {
  const out: { reponse: string; message: string }[] = [];
  const ajoute = (reponse: string): void => {
    if (out.some((o) => o.reponse === reponse)) return;
    const v = corrigerQuestion(course, q, reponse);
    if (v.lisible && !v.juste && v.texte) out.push({ reponse, message: v.texte });
  };
  if (q.kind === 'saisie' || q.kind === 'trou' || q.kind === 'droite') {
    for (const e of course.errors) {
      let faux: Rational[] = [];
      try {
        faux = e.wrongValues(q.ex);
      } catch {
        faux = [];
      }
      for (const f of faux) ajoute(nombreTexte(f));
    }
  }
  if (q.kind === 'calculer') {
    // Ce qu'un élève fait vraiment : une ligne juste jusque-là, puis un signe changé sur un nombre de la ligne suivante ; et le mauvais verdict.
    const ls = courseCalcLines(q).map(latexTexte);
    const vus = new Set<string>();
    for (let k = 1; k < ls.length; k++) {
      for (const m of ls[k]!.matchAll(/(^|[^\d)])(−?)(\d+)/g)) {
        const i = m.index! + m[1]!.length;
        const ligne = ls[k]!.slice(0, i) + (m[2] ? '' : '−') + m[3] + ls[k]!.slice(i + m[2]!.length + m[3]!.length);
        const v = corrigerQuestion(course, q, [...ls.slice(0, k), ligne].join('\n'));
        if (v.lisible && !v.juste && !vus.has(v.texte) && /signe/i.test(v.texte)) {
          vus.add(v.texte);
          out.push({ reponse: [...ls.slice(0, k), ligne].join('\n'), message: v.texte });
        }
      }
    }
    ajoute([...ls, q.isSolution ? 'pas solution' : 'solution'].join('\n'));
  }
  if (q.kind === 'choix') q.options.forEach((_, i) => i !== q.correctIndex && ajoute(String(i + 1)));
  if (q.kind === 'qcm') q.choices.forEach((_, i) => i !== q.correctIndex && ajoute(String(i + 1)));
  if (q.kind === 'vraifaux') ajoute(q.isTrue ? 'faux' : 'vrai');
  return out;
}

/** La bonne réponse à une étape à action (étape sans action : « suite »). */
export function bonneReponseEtape(step: EtapeStep): string {
  const a = step.action;
  if (!a || a.type === 'comprends') return 'suite';
  if (a.type === 'trou') return String(a.correct + 1);
  if (a.type === 'graduation') return String(a.target);
  if (a.type === 'morceau') return a.target.map((t) => t + 1).join(', ');
  return a.target.join(', ');
}
