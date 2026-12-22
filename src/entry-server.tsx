import { renderToString } from 'react-dom/server';
import App from './App';
import { SEO_LASTMOD, getRouteSeo } from './data/seo';
import { SITE_URL, VALID_ROUTES, getCanonicalUrl, getRouteHref } from './lib/routing';
import type { RouteId } from './types';

export { SEO_LASTMOD, SITE_URL, VALID_ROUTES, getCanonicalUrl, getRouteHref, getRouteSeo };

export function renderRoute(route: RouteId): string {
  return renderToString(<App initialRoute={route} initialLang="he" />);
}
