import type { Lang } from './ui';

// Astro exposes the configured base with a trailing slash. Strip it so the
// helpers can join paths consistently ("/groupx" or "" at the root).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  if (!BASE) return path;
  if (path === BASE || path.startsWith(`${BASE}/`)) return path;
  return `${BASE}${path}`;
}

export function stripBase(pathname: string): string {
  if (!BASE) return pathname;
  if (pathname === BASE) return '/';
  if (pathname.startsWith(`${BASE}/`)) return pathname.slice(BASE.length) || '/';
  return pathname;
}

export const asset = withBase;

export function getLangFromUrl(url: URL): Lang {
  const [, first] = stripBase(url.pathname).split('/');
  return first === 'zh' ? 'zh' : 'en';
}

export function localizePath(path: string, lang: Lang): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return withBase(normalized);
  if (normalized === '/') return withBase('/zh/');
  return withBase(`/zh${normalized}`);
}

export function altLangPath(pathname: string, target: Lang): string {
  const stripped = stripBase(pathname);
  const isZh = stripped === '/zh' || stripped.startsWith('/zh/');
  let base = isZh ? stripped.replace(/^\/zh/, '') : stripped;
  if (!base.startsWith('/')) base = `/${base}`;
  if (base === '' || base === '/404' || base === '/404/') base = '/';
  if (target === 'zh') return withBase(base === '/' ? '/zh/' : `/zh${base}`);
  return withBase(base);
}

export function isActive(pathname: string, href: string, lang: Lang): boolean {
  const localized = localizePath(href, lang);
  const normalize = (value: string) => value.replace(/\/+$/, '') || '/';
  const current = normalize(stripBase(pathname));
  const target = normalize(stripBase(localized));
  if (target === '/' || target === '/zh') return current === target;
  return current === target || current.startsWith(`${target}/`);
}

export function formatDate(date: string | Date, lang: Lang): string {
  const value = typeof date === 'string' ? new Date(`${date}T12:00:00Z`) : date;
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-GB', {
    year: 'numeric',
    month: lang === 'zh' ? 'long' : 'short',
    day: 'numeric',
  }).format(value);
}

export function formatDateShort(date: string, lang: Lang): string {
  const value = new Date(`${date}T12:00:00Z`);
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-GB', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(value);
}
