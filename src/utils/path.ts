/** Public URL path of the current page, as Webflow had it: "/", "/about", "/projekti/cubo-golf". */
export function pagePath(url: URL): string {
  const p = url.pathname
    .replace(/\.html$/, '')
    .replace(/\/index$/, '/')
    .replace(/\/$/, '');
  return p || '/';
}
