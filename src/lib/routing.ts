import type { MouseEvent } from 'react';
import type { RouteId, TopicKey } from '../types';

export const SITE_URL = 'https://shaydayanwork.github.io/barcohentherapy';

export const VALID_TOPICS: TopicKey[] = [
  'anxiety',
  'trauma',
  'depression',
  'relationships',
  'transitions',
  'approach',
];

export const VALID_ROUTES: RouteId[] = [
  'home',
  'about',
  'services',
  'topics',
  ...VALID_TOPICS,
  'contact',
  'privacy',
  'accessibility',
];

export function normalizeBasePath(rawBase?: string): string {
  const base = rawBase && rawBase.trim() ? rawBase.trim() : '/';
  const withLeading = base.startsWith('/') ? base : `/${base}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function getBasePath(): string {
  return normalizeBasePath(import.meta.env.BASE_URL);
}

/**
 * Returns the route path relative to the site root, starting and ending with `/`.
 * Example: 'home' -> '/', 'about' -> '/about/'
 */
export function getRoutePath(route: RouteId): string {
  return route === 'home' ? '/' : `/${route}/`;
}

/**
 * Returns the browser href including the configured Vite BASE_URL.
 * Example with BASE_URL='/barcohentherapy/': 'about' -> '/barcohentherapy/about/'
 * Example with BASE_URL='/': 'about' -> '/about/'
 */
export function getRouteHref(route: RouteId, baseOverride?: string): string {
  const base = normalizeBasePath(baseOverride ?? getBasePath());
  return route === 'home' ? base : `${base}${route}/`;
}

/**
 * Returns the full canonical URL on GitHub Pages with no hash fragments.
 */
export function getCanonicalUrl(route: RouteId): string {
  return `${SITE_URL}${getRoutePath(route)}`;
}

export function isValidRoute(value: string): value is RouteId {
  return (VALID_ROUTES as string[]).includes(value);
}

/**
 * Parses a route from pathname (clean URLs), with graceful fallback to legacy hash URLs.
 */
export function parseLocationRoute(
  pathname: string,
  hash = '',
  baseOverride?: string
): { route: RouteId; fromHash: boolean } {
  const base = normalizeBasePath(baseOverride ?? getBasePath());
  let relPath = pathname || '/';

  if (base !== '/' && relPath.startsWith(base)) {
    relPath = relPath.slice(base.length);
  } else if (base !== '/' && `${relPath}/` === base) {
    relPath = '';
  }

  relPath = relPath
    .replace(/^\/+/, '')
    .replace(/\/+$/, '')
    .replace(/\/?index\.html$/i, '');

  if (relPath === '' || relPath === 'home') {
    const hashCandidate = hash.replace(/^#\/?/, '').trim();
    if (hashCandidate && hashCandidate !== 'main' && isValidRoute(hashCandidate)) {
      return { route: hashCandidate, fromHash: true };
    }
    return { route: 'home', fromHash: false };
  }

  if (isValidRoute(relPath)) {
    return { route: relPath, fromHash: false };
  }

  return { route: 'home', fromHash: false };
}

/**
 * Returns true when an anchor click should be handled as an in-app navigation
 * instead of triggering a full browser reload or new tab.
 */
export function shouldInterceptNavigationClick(
  event: MouseEvent<HTMLAnchorElement>
): boolean {
  return !(
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.altKey ||
    event.ctrlKey ||
    event.shiftKey
  );
}
