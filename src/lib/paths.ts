const rawBase = import.meta.env.BASE_URL || '/';

export const BASE_URL = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export function withBase(path = '/'): string {
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith('mailto:') || path.startsWith('#')) {
    return path;
  }
  if (path === '/') return BASE_URL;
  return `${BASE_URL}${path.replace(/^\/+/, '')}`;
}

export function stripBase(pathname: string): string {
  const baseWithoutTrailingSlash = BASE_URL.replace(/\/$/, '');
  let path = pathname;
  if (baseWithoutTrailingSlash && path.startsWith(baseWithoutTrailingSlash)) {
    path = path.slice(baseWithoutTrailingSlash.length);
  }
  if (!path) return '/';
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return path || '/';
}

export function isPathActive(currentPath: string, href: string): boolean {
  if (href === '/') return currentPath === '/';
  return currentPath === href || currentPath.startsWith(`${href}/`);
}
