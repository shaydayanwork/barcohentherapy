import { useEffect, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';
import { CONTENT } from './data/content';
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

const VALID_TOPICS: TopicKey[] = [
  'anxiety',
  'trauma',
  'depression',
  'relationships',
  'transitions',
  'approach',
];

const VALID_ROUTES: RouteId[] = [
  'home',
  'about',
  'services',
  'topics',
  'contact',
  'privacy',
  'accessibility',
  ...VALID_TOPICS,
];

function parseHashRoute(): RouteId {
  const raw = (window.location.hash || '#home').replace(/^#\/?/, '') as RouteId;
  return VALID_ROUTES.includes(raw) ? raw : 'home';
}

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('bar_lang');
    if (saved === 'he' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors in restricted frames
  }
  return 'he';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [route, setRoute] = useState<RouteId>(parseHashRoute);

  const t = CONTENT[lang];

  // Register PWA service worker for offline caching & auto-updates
  useEffect(() => {
    if ('serviceWorker' in navigator) {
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

  // Listen for browser back/forward hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update document title per route and language
  useEffect(() => {
    if (route === 'home') document.title = t.home.title;
    else if (route === 'about') document.title = t.about.title;
    else if (route === 'services') document.title = t.tree.title;
    else if (route === 'topics') document.title = t.topicsDir.title;
    else if (route === 'contact') document.title = t.contact.title;
    else if (route === 'privacy') document.title = t.privacy.title;
    else if (route === 'accessibility') document.title = t.accessibility.title;
    else document.title = t.pages[route].title;
  }, [route, t]);

  const navigate = (nextRoute: RouteId) => {
    if (window.location.hash !== `#${nextRoute}`) {
      window.location.hash = `#${nextRoute}`;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
