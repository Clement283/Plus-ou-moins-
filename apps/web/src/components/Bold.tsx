import { Fragment, type ReactNode } from 'react';

/** Une citation courte (« fois », guillemets compris) ou une formule : des morceaux reliés par un signe de calcul entouré d'espaces (« x + 3 = 7 », « ]−∞ , 3[ »). */
const FORMULA = /« [^«»]{1,24} »|\S+(?: [+−×÷=<>≤≥,] \S+)+/g;

/** Chaque formule dans une balise insécable : elle ne se coupe jamais en fin de ligne ; le texte lui-même ne change pas. */
function keepFormulas(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(FORMULA)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <span key={m.index} className="nowrap">
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Texte des cours : `**gras**` devient <b>, et les formules restent sur une ligne. Rien d'autre n'est interprété. */
export function Bold({ text }: { text: string }) {
  return (
    <>
      {text
        .split('**')
        .map((part, i) => (i % 2 === 1 ? <b key={i}>{keepFormulas(part)}</b> : <Fragment key={i}>{keepFormulas(part)}</Fragment>))}
    </>
  );
}
