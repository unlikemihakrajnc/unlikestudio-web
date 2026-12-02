/** Public URL path of the current page, as indexed by Google: "/", "/about", "/projekti/cubo-golf". */
export function pagePath(url: URL): string {
  const p = url.pathname
    .replace(/\.html$/, '')
    .replace(/\/index$/, '/')
    .replace(/\/$/, '');
  return p || '/';
}
