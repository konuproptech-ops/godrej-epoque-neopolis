const normalizedBase = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

export const BASE_PATH = normalizedBase;

export function assetUrl(path: string): string {
  if (!path || /^(https?:)?\/\//.test(path) || path.startsWith('data:')) {
    return path;
  }
  const clean = path.replace(/^\/+/, '');
  return `${BASE_PATH}/${clean}`;
}
