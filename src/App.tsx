import { useEffect, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';
import { CONTENT } from './data/content';
import { getRouteSeo } from './data/seo';
import {
  VALID_TOPICS,
  getRouteHref,
  isValidRoute,
  parseLocationRoute,
} from './lib/routing';
import { Layout } from './components/Layout';
import { TreeOfLifeExplorer } from './components/TreeOfLifeExplorer';
import {
  AboutView,
  ContactView,
  HomeView,
  LegalView,
  TopicDetailView,
  TopicsDirectoryView,
} from './components/PageViews';
import type { Lang, RouteId, TopicKey } from './types';

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setJsonLdScript(data: Record<string, unknown>) {
  let el = document.head.querySelector<HTMLScriptElement>('script#seo-jsonld');
  if (!el) {
    el = document.createElement('script');
    el.id = 'seo-jsonld';
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function getInitialLang(initialLang?: Lang): Lang {
  if (initialLang) return initialLang;
  if (typeof window === 'undefined') return 'he';
  try {
    const saved = window.localStorage.getItem('bar_lang');
    if (saved === 'he' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors in restricted frames
  }
  return 'he';
}

function getInitialRoute(initialRoute?: RouteId): RouteId {
  if (initialRoute) return initialRoute;
  if (typeof window === 'undefined') return 'home';

  try {
    const redirectPath = window.sessionStorage.getItem('gh_spa_redirect');
    if (redirectPath) {
      window.sessionStorage.removeItem('gh_spa_redirect');
      const restored = parseLocationRoute(redirectPath, '');
      if (isValidRoute(restored.route)) {
        return restored.route;
      }
    }
  } catch {
    // Ignore storage errors
  }

  return parseLocationRoute(window.location.pathname, window.location.hash).route;
}

export interface AppProps {
  initialRoute?: RouteId;
  initialLang?: Lang;
}

export default function App({ initialRoute, initialLang }: AppProps = {}) {
  const [lang, setLang] = useState<Lang>(() => getInitialLang(initialLang));
  const [route, setRoute] = useState<RouteId>(() => getInitialRoute(initialRoute));

  const t = CONTENT[lang];

  // Register PWA service worker for offline caching & auto-updates
  useEffect(() => {
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      try {
        registerSW({
          immediate: true,
          onRegisterError() {
            // Silently ignore SW registration errors in restricted preview frames
          },
        });
      } catch {
        // Ignore synchronous errors in restricted environments
      }
    }
  }, []);

  // Normalize URL on first load when redirected from 404.html or legacy hash URL
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const parsed = parseLocationRoute(window.location.pathname, window.location.hash);
    const desiredHref = getRouteHref(route);
    if (parsed.fromHash || window.location.pathname !== desiredHref) {
      window.history.replaceState({ route }, '', desiredHref);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync HTML direction, lang attribute, and localStorage
  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('bar_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, t.dir]);

  // Listen for browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const next = parseLocationRoute(window.location.pathname, window.location.hash).route;
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keep per-page SEO head tags & JSON-LD synchronized on route or language change
  useEffect(() => {
    const seo = getRouteSeo(route, lang);
    document.title = seo.title;
    setCanonicalLink(seo.canonicalUrl);
    setMetaTag('name', 'description', seo.description);
    setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('property', 'og:url', seo.canonicalUrl);
    setMetaTag('property', 'og:type', seo.ogType);
    setMetaTag('property', 'og:image', seo.ogImage);
    setMetaTag('property', 'og:image:alt', seo.ogImageAlt);
    setMetaTag('property', 'og:site_name', seo.siteName);
    setMetaTag('property', 'og:locale', seo.ogLocale);
    setMetaTag('property', 'og:locale:alternate', seo.ogLocaleAlternate);
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);
    setMetaTag('name', 'twitter:image', seo.ogImage);
    setMetaTag('name', 'twitter:image:alt', seo.ogImageAlt);
    setJsonLdScript(seo.jsonLd);
  }, [route, lang]);

  const navigate = (nextRoute: RouteId) => {
    const nextHref = getRouteHref(nextRoute);
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== nextHref) {
        window.history.pushState({ route: nextRoute }, '', nextHref);
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
    setRoute(nextRoute);
  };

  const toggleLang = () => {
    setLang((prev) => (prev === 'he' ? 'en' : 'he'));
  };

  let view = <HomeView t={t} onNavigate={navigate} />;
  if (route === 'about') {
    view = <AboutView t={t} onNavigate={navigate} />;
  } else if (route === 'services') {
    view = <TreeOfLifeExplorer t={t} onNavigate={navigate} />;
  } else if (route === 'topics') {
    view = <TopicsDirectoryView t={t} onNavigate={navigate} />;
  } else if (route === 'contact') {
    view = <ContactView t={t} onNavigate={navigate} />;
  } else if (route === 'privacy') {
    view = <LegalView t={t} docKey="privacy" onNavigate={navigate} />;
  } else if (route === 'accessibility') {
    view = <LegalView t={t} docKey="accessibility" onNavigate={navigate} />;
  } else if (VALID_TOPICS.includes(route as TopicKey)) {
    view = <TopicDetailView t={t} topicKey={route as TopicKey} onNavigate={navigate} />;
  }

  return (
    <Layout
      t={t}
      lang={lang}
      route={route}
      onNavigate={navigate}
      onToggleLang={toggleLang}
    >
      {view}
    </Layout>
  );
}
