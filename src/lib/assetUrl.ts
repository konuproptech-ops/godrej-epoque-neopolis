function resolveBasePath(): string {
  // In Vite dev server, assets are always served from '/'
  if (import.meta.env.DEV) {
    return '';
  }

  // In production, Vite emits this bundle inside <mount>/assets/index-*.js.
  // Resolving '../' against import.meta.url always gives '<mount>/' whether the site
  // is served from '/', '/godrej-epoque-neopolis/', or a subdomain/custom domain.
  if (typeof window !== 'undefined' && import.meta.url && import.meta.url.includes('/assets/')) {
    try {
      const resolved = new URL('../', import.meta.url).pathname.replace(/\/+$/, '');
      return resolved;
    } catch {
      // Fall back to compile-time BASE_URL
    }
  }

  const envBase = import.meta.env.BASE_URL || '/';
  if (envBase === './' || envBase === '.') {
    return '';
  }
  return envBase.replace(/\/+$/, '');
}

export const BASE_PATH = resolveBasePath();

export function assetUrl(path: string): string {
  if (!path || /^(https?:)?\/\//.test(path) || path.startsWith('data:')) {
    return path;
  }
  const clean = path.replace(/^\/+/, '');
  return `${BASE_PATH}/${clean}`;
}
