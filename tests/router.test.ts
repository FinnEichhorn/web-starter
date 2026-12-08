import { describe, expect, it } from 'vitest';
import { href, parse } from '../src/router';

describe('router', () => {
  it('opens home with no hash', () => {
    expect(parse('')).toEqual({ name: 'home' });
    expect(parse('#/')).toEqual({ name: 'home' });
  });

  it('reads a screen from the hash', () => {
    expect(parse('#/about')).toEqual({ name: 'about' });
    expect(parse('#/about/')).toEqual({ name: 'about' });
  });

  it('keeps an unknown address for the not-found page', () => {
    expect(parse('#/nope')).toEqual({ name: 'notFound', path: 'nope' });
  });

  it('makes links that read back as the same route', () => {
    for (const route of [{ name: 'home' }, { name: 'about' }] as const) {
      expect(parse(href(route))).toEqual(route);
    }
  });
});
