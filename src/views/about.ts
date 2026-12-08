import { h } from '../dom';
import { href } from '../router';

export function about(): HTMLElement {
  return h(
    'main',
    null,
    h('h1', null, 'About'),
    h('p', null, `Version ${__APP_VERSION__}.`),
    h('p', null, h('a', { href: href({ name: 'home' }) }, 'Back home')),
  );
}
