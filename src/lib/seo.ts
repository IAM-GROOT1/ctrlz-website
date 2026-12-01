/**
 * Pure helpers for canonical URLs and structured data. No Astro, no network, so
 * they can be unit tested.
 */

/**
 * The public path of a page. The build writes flat files ("/download.html") but
 * the site serves, links and lists them without the extension, and redirects
 * the ".html" form. Canonicals must use the form that does not redirect.
 */
export function cleanPath(pathname: string): string {
  const path = pathname
    .replace(/\/index\.html$/, '/')
    .replace(/\.html$/, '')
    .replace(/\/+$/, '');
  return path || '/';
}

/** JSON for an inline script element: "<" is escaped so text can never close the tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function breadcrumbs(siteUrl: string, items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).href,
    })),
  };
}
