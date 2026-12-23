/**
 * Build base-aware URLs for GitHub Pages subpath deployments
 * while leaving external links, protocol links, and hash anchors untouched.
 */
export function withBase(path: string): string {
  if (
    !path ||
    /^(https?:|mailto:|tel:|data:|#)/i.test(path)
  ) {
    return path;
  }

  const rawBase = import.meta.env.BASE_URL || '/';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;

  return `${normalizedBase}${normalizedPath}`;
}

export function absoluteUrl(path: string, site?: URL | string): string {
  if (/^https?:/i.test(path)) {
    return path;
  }
  const resolvedSite = site
    ? typeof site === 'string'
      ? site
      : site.toString()
    : 'https://ggrowb.github.io';
  const basePath = withBase(path);
  return new URL(basePath, resolvedSite).toString();
}
