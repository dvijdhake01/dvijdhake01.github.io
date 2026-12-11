/**
 * Resolve a public-dir asset path against the Vite base URL so the same
 * build works at domain root (Vercel) and under a GitHub Pages subpath.
 * Usage: assetUrl('images/profile.webp') -> '<base>images/profile.webp'
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || './';
  const clean = path.replace(/^\//, '');
  return base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`;
}
