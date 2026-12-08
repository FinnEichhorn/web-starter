import './style.css';
import { h } from './dom';
import { href, parse, type Route } from './router';
import { about } from './views/about';
import { home } from './views/home';

const APP_NAME = 'My App';
const app = document.getElementById('app')!;

function view(route: Route): HTMLElement {
  switch (route.name) {
    case 'home':
      return home();
    case 'about':
      return about();
    case 'notFound':
      return h('main', null, h('h1', null, 'Page not found'), h('p', null, h('a', { href: href({ name: 'home' }) }, 'Go home')));
  }
}

function render(): void {
  app.replaceChildren(view(parse(location.hash)));
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();

// ---- Offline support and updates (built site only, not `npm run dev`) ----

function isTyping(): boolean {
  const el = document.activeElement;
  return el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement;
}

/** Reloads into the new version now, or at the next screen change if the user is typing. */
function reloadWhenIdle(): void {
  if (!isTyping()) {
    location.reload();
    return;
  }
  window.addEventListener('hashchange', () => location.reload(), { once: true });
}

async function setUpServiceWorker(): Promise<void> {
  const hadController = !!navigator.serviceWorker.controller;
  const registration = await navigator.serviceWorker.register('./sw.js');

  // First install: the worker claims the page and nothing needs reloading.
  // Later installs: switch once the new version is ready.
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    reloading = true;
    reloadWhenIdle();
  });

  const activate = (worker: ServiceWorker | null | undefined) => {
    if (!worker || !navigator.serviceWorker.controller) return;
    console.info(`${APP_NAME}: new version ready, switching over`);
    worker.postMessage('SKIP_WAITING');
  };
  // The new version may be waiting, still installing, or found later.
  const watch = (worker: ServiceWorker | null) => {
    if (!worker) return;
    if (worker.state === 'installed') activate(worker);
    else worker.addEventListener('statechange', () => worker.state === 'installed' && activate(worker));
  };
  watch(registration.waiting);
  watch(registration.installing);
  registration.addEventListener('updatefound', () => watch(registration.installing));
}

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    setUpServiceWorker().catch((error: unknown) => console.warn('Offline mode unavailable:', error));
  });
}
