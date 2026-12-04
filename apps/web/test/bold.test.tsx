import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { Bold } from '../src/components/Bold';

afterEach(cleanup);

describe('Bold : gras et formules insécables', () => {
  it('une formule dans une phrase est dans une balise insécable, le texte ne change pas', () => {
    const text = 'Dans **(x − 1)(x + 4) = 0**, il y a deux facteurs. Ici ]−∞ , 3[ et 5x + 1 = 2x + 10.';
    const { container } = render(<p><Bold text={text} /></p>);
    expect(container.textContent).toBe(text.replaceAll('**', ''));
    expect([...container.querySelectorAll('.nowrap')].map((n) => n.textContent)).toEqual(['(x − 1)(x + 4) = 0', ']−∞ , 3[', '5x + 1 = 2x + 10.']);
    expect(container.querySelector('b .nowrap')?.textContent).toBe('(x − 1)(x + 4) = 0');
  });

  it('une citation courte garde ses guillemets sur la même ligne', () => {
    const { container } = render(<p><Bold text="Deux parenthèses collées veulent dire « fois »." /></p>);
    expect(container.querySelector('.nowrap')?.textContent).toBe('« fois »');
  });

  it('une phrase sans calcul reste telle quelle', () => {
    const { container } = render(<p><Bold text="Une phrase **sans** calcul, avec une virgule." /></p>);
    expect(container.querySelectorAll('.nowrap')).toHaveLength(0);
  });
});
