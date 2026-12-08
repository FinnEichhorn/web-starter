import { h, toast } from '../dom';
import { href } from '../router';

export function home(): HTMLElement {
  let count = 0;
  const shown = h('output', { class: 'count' }, count);
  return h(
    'main',
    null,
    h('h1', null, 'My App'),
    h('p', null, 'Plain TypeScript and CSS. Replace this screen with your own.'),
    h('div', { class: 'card' },
      shown,
      h('button', {
        type: 'button',
        class: 'primary',
        onClick: () => {
          count += 1;
          shown.textContent = String(count);
          if (count === 10) toast('Ten!');
        },
      }, 'Add one'),
    ),
    h('p', null, h('a', { href: href({ name: 'about' }) }, 'About this app')),
  );
}
