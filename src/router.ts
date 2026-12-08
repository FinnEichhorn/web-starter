// Hash routes (#/about) so the app works as static files on any host
// (GitHub Pages included) and every page load is index.html, which the
// service worker has cached. Add a screen: a case here, a view in src/views/.

export type Route = { name: 'home' } | { name: 'about' } | { name: 'notFound'; path: string };

/** The route for an address's hash, e.g. "#/about". */
export function parse(hash: string): Route {
  const path = hash.replace(/^#\/?/, '').replace(/\/$/, '');
  switch (path) {
    case '':
      return { name: 'home' };
    case 'about':
      return { name: 'about' };
    default:
      return { name: 'notFound', path };
  }
}

/** The link for a route, for <a href>. */
export function href(route: Route): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'about':
      return '#/about';
    case 'notFound':
      return `#/${route.path}`;
  }
}
