// Lire une ligne tapée par l'élève : « 2x+3=7 », « −x + 4 ⩾ 2x », « x = −3 ».
// Le clavier de l'appli n'a que : chiffres, x, +, −, × (3×x se lit 3x), ÷ (une fraction : 12/3, 3x/3, −6/−2), =, <, >, ⩽, ⩾ (et l'espace, ignoré).
// Les parenthèses autour d'un entier signé sont acceptées : « −3x ÷ (−3) = 12 ÷ (−3) » se lit comme « −3x ÷ −3 = 12 ÷ −3 ».
import { type Equation, type Member, type Relation, cst, xt } from './equation';

export type ParseError =
  | 'vide' // rien de tapé
  | 'sans-signe' // pas de =, <, >, ⩽, ⩾
  | 'deux-signes' // plus d'un signe =, <, >…
  | 'membre-vide' // « = 7 » ou « 2x = »
  | 'mal-ecrit'; // « 2x3 », « ++ », « x2 », caractère inconnu…

export type ParseResult = { ok: true; eq: Equation } | { ok: false; error: ParseError };

const REL: Record<string, Relation> = {
  '=': '=',
  '<': '<',
  '>': '>',
  '⩽': '<=',
  '≤': '<=',
  '<=': '<=',
  '⩾': '>=',
  '≥': '>=',
  '>=': '>=',
};

const TERM = '(\\d*x|\\d+)(\\/-?\\d+)?';
const MEMBER = new RegExp(`^[+-]?${TERM}([+-]${TERM})*$`);

/** Un membre : suite de termes « ±nombre », « ±x », « ±nombre x », chacun éventuellement « /nombre ». Les termes nuls sont retirés. */
function member(s: string): Member | null {
  if (!MEMBER.test(s)) return null;
  const out: Member = [];
  for (const m of s.matchAll(/([+-]?)(\d*)(x?)(?:\/(-?\d+))?/g)) {
    if (m[0] === '') continue;
    const sign = m[1] === '-' ? -1 : 1;
    const den = m[4] === undefined ? undefined : Number(m[4]);
    if (den === 0) return null;
    if (m[3]) {
      const c = sign * (m[2] === '' ? 1 : Number(m[2]));
      if (c !== 0) out.push(xt(c, den));
    } else {
      const v = sign * Number(m[2]);
      if (v !== 0) out.push(cst(v, den));
    }
  }
  return out.length ? out : [cst(0)];
}

/** Produits « 3×x », « x×3 », « 2x×3 », « 2×3 » : remplacés par le terme calculé (6x, 6). Deux x multipliés : laissé tel quel (mal écrit). */
function products(s: string): string {
  return s.replace(/(\d*x|\d+)(?:×(\d*x|\d+))+/g, (prod) => {
    const fs = prod.split('×');
    const xs = fs.filter((f) => f.endsWith('x')).length;
    if (xs > 1) return prod;
    const c = fs.reduce((a, f) => a * (f === 'x' ? 1 : Number(f.replace('x', ''))), 1);
    return xs ? `${c}x` : String(c);
  });
}

export function parseEquation(text: string): ParseResult {
  const s = text
    .replace(/\s+/g, '')
    .replace(/[−–]/g, '-')
    .replace(/X/g, 'x')
    .replace(/÷/g, '/')
    .replace(/[*·]/g, '×')
    // « ÷ (−3) », « × (−3) » : les parenthèses autour d'un entier signé sont lues comme « ÷ −3 ».
    .replace(/\((-?\d+)\)/g, '$1');
  if (s === '') return { ok: false, error: 'vide' };
  const rels = s.match(/<=|>=|[=<>⩽⩾≤≥]/g) ?? [];
  if (rels.length === 0) return { ok: false, error: 'sans-signe' };
  if (rels.length > 1) return { ok: false, error: 'deux-signes' };
  const r = rels[0]!;
  const i = s.indexOf(r);
  const [l, rt] = [s.slice(0, i), s.slice(i + r.length)];
  if (l === '' || rt === '') return { ok: false, error: 'membre-vide' };
  const left = member(products(l));
  const right = member(products(rt));
  if (!left || !right) return { ok: false, error: 'mal-ecrit' };
  return { ok: true, eq: { left, right, rel: REL[r]! } };
}
