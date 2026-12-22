import type { MouseEvent as ReactMouseEvent } from 'react';
import { APP_IMAGES } from '../data/assets';
import { getRouteHref, shouldInterceptNavigationClick } from '../lib/routing';
import { ContactSection } from './ContactSection';
import { ImageWithFallback } from './ImageWithFallback';
import type { LocaleBundle, RouteId, TopicKey } from '../types';

interface ViewProps {
  t: LocaleBundle;
  onNavigate: (route: RouteId) => void;
}

function makeNavHandler(onNavigate: (route: RouteId) => void, route: RouteId) {
  return (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (!shouldInterceptNavigationClick(event)) return;
    event.preventDefault();
    onNavigate(route);
  };
}

function Breadcrumb({
  items,
  onNavigate,
}: {
  items: { label: string; route?: RouteId }[];
  onNavigate: (route: RouteId) => void;
}) {
  return (
    <nav className="breadcrumb container view-enter" aria-label="Breadcrumb">
      <ol>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`}>
              {item.route && !isLast ? (
                <a
                  href={getRouteHref(item.route)}
                  onClick={makeNavHandler(onNavigate, item.route)}
                >
                  {item.label}
                </a>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function HomeView({ t, onNavigate }: ViewProps) {
  const h = t.home;

  return (
    <>
      <section className="hero view-enter" aria-labelledby="hero-title">
        <div>
          <span className="eyebrow">{h.eyebrow}</span>
          <h1 id="hero-title">{h.h1}</h1>
          <p className="lead">{h.lead}</p>
          <div className="actions">
            <a
              className="btn"
              href={getRouteHref('contact')}
              onClick={makeNavHandler(onNavigate, 'contact')}
            >
              {h.ctaPrimary}
            </a>
            <a
              className="btn secondary"
              href={getRouteHref('approach')}
              onClick={makeNavHandler(onNavigate, 'approach')}
            >
              {h.ctaSecondary}
            </a>
          </div>
          <p style={{ color: '#625d51' }}>{h.sub}</p>
        </div>
        <ImageWithFallback
          src={APP_IMAGES.portrait}
          alt={t.about.caption}
          fallbackLabel={t.brand}
          className="hero-photo"
        />
      </section>

      <section className="section white">
        <div className="inner split">
          <div>
            <span className="eyebrow">{h.introEyebrow}</span>
            <h2>{h.introH2}</h2>
            <p>{h.introP}</p>
            <a
              className="btn secondary"
              href={getRouteHref('about')}
              onClick={makeNavHandler(onNavigate, 'about')}
            >
              {h.introBtn}
            </a>
          </div>
          <ImageWithFallback
            src={APP_IMAGES.readingNook}
            alt={h.introImgAlt}
            loading="lazy"
            fallbackLabel={h.introImgAlt}
            className="portrait portrait-right"
          />
        </div>
      </section>

      <section className="section sage" aria-labelledby="treatment-title">
        <div className="inner">
          <h2 id="treatment-title">{h.treatH2}</h2>
          <p>{h.treatP}</p>
          <div className="cards">
            {t.cards.map((card) => (
              <a
                key={card.route}
                className="card"
                href={getRouteHref(card.route)}
                onClick={makeNavHandler(onNavigate, card.route)}
              >
                <small>{card.num}</small>
                <h3>{card.group}</h3>
                <span>{t.topicsDir.readMore} ↗</span>
              </a>
            ))}
          </div>
          <p style={{ marginTop: '28px' }}>
            <a
              className="btn secondary"
              href={getRouteHref('topics')}
              onClick={makeNavHandler(onNavigate, 'topics')}
            >
              {h.treatAll} ↗
            </a>
          </p>
        </div>
      </section>

      <section className="section white" aria-labelledby="approach-title">
        <div className="inner">
          <h2 id="approach-title">{h.approachH2}</h2>
          <p>{h.approachP1}</p>
          <p>{h.approachP2}</p>
          <a
            className="btn secondary"
            href={getRouteHref('approach')}
            onClick={makeNavHandler(onNavigate, 'approach')}
          >
            {h.approachBtn} ↗
          </a>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-title">
        <div className="inner">
          <h2 id="contact-title">{h.contactH2}</h2>
          <p>{h.contactP}</p>
          <ContactSection t={t} />
        </div>
      </section>
    </>
  );
}

export function AboutView({ t, onNavigate }: ViewProps) {
  const a = t.about;

  return (
    <>
      <Breadcrumb
        items={[{ label: t.sharedTopic.homeCrumb, route: 'home' }, { label: a.crumb }]}
        onNavigate={onNavigate}
      />
      <section className="section view-enter">
        <div className="inner">
          <div className="about-hero-visual">
            <ImageWithFallback
              src={APP_IMAGES.readingNook}
              alt={a.caption}
              fallbackLabel={a.caption}
            />
            <p style={{ marginTop: '12px', color: '#625d51', fontSize: '15px' }}>
              {a.caption}
            </p>
          </div>
          <div className="about-body">
            <h1>{a.h2}</h1>
            <p>{a.p1}</p>
            <p>{a.p2}</p>
            <div className="credentials">
              <h2>{a.credH3}</h2>
              <ul>
                {a.creds.map((cred) => (
                  <li key={cred}>{cred}</li>
                ))}
              </ul>
            </div>
            <a
              className="btn"
              href={getRouteHref('contact')}
              onClick={makeNavHandler(onNavigate, 'contact')}
            >
              {a.cta}
            </a>
          </div>
        </div>
      </section>

      <section className="section sage">
        <div className="inner">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>{a.guideH2}</h2>
          <ul className="feature-list">
            {a.guides.map((guide) => (
              <li key={guide}>
                <span>&#10003;</span>
                {guide}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function TopicsDirectoryView({ t, onNavigate }: ViewProps) {
  const d = t.topicsDir;

  return (
    <>
      <Breadcrumb
        items={[{ label: t.sharedTopic.homeCrumb, route: 'home' }, { label: d.eyebrow }]}
        onNavigate={onNavigate}
      />
      <section className="pagehead view-enter">
        <img src={APP_IMAGES.backdrop} alt="" aria-hidden="true" className="pagehead-bg" />
        <span className="eyebrow">{d.eyebrow}</span>
        <h1>{d.h1}</h1>
        <p>{d.lead}</p>
      </section>
      <section className="content view-enter">
        <div className="cards">
          {t.cards.map((card) => (
            <div className="card" key={card.route}>
              <small>{card.group}</small>
              <h3>{card.title}</h3>
              <span>{card.desc}</span>
              <a
                className="btn"
                href={getRouteHref(card.route)}
                onClick={makeNavHandler(onNavigate, card.route)}
              >
                {d.readMore} ↗
              </a>
            </div>
          ))}
        </div>
        <div className="callout">{d.callout}</div>
        <div className="gridlinks">
          <a
            href={getRouteHref('services')}
            onClick={makeNavHandler(onNavigate, 'services')}
          >
            {d.treeLink} ↗
          </a>
          <a
            href={getRouteHref('approach')}
            onClick={makeNavHandler(onNavigate, 'approach')}
          >
            {d.approachLink} ↗
          </a>
        </div>
        <p style={{ marginTop: '2rem' }}>
          <a
            className="btn"
            href={getRouteHref('contact')}
            onClick={makeNavHandler(onNavigate, 'contact')}
          >
            {t.sharedTopic.beginBtn}
          </a>
        </p>
      </section>
    </>
  );
}

export function TopicDetailView({
  t,
  topicKey,
  onNavigate,
}: ViewProps & { topicKey: TopicKey }) {
  const p = t.pages[topicKey];
  const s = t.sharedTopic;

  return (
    <>
      <Breadcrumb
        items={[
          { label: s.homeCrumb, route: 'home' },
          { label: s.topicsCrumb, route: 'topics' },
          { label: p.crumb },
        ]}
        onNavigate={onNavigate}
      />
      <section className="pagehead view-enter">
        <img src={APP_IMAGES.backdrop} alt="" aria-hidden="true" className="pagehead-bg" />
        <span className="eyebrow">{p.eyebrow}</span>
        <h1>{p.h1}</h1>
        <p>{p.lead}</p>
      </section>
      <section className="content view-enter">
        <article>
          <p>{p.intro}</p>
          <h2>{p.listTitle}</h2>
          <ul>
            {p.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>{p.howTitle}</h2>
          <p>{p.howText}</p>
          <div className="callout">{s.callout}</div>
          <h2>{s.beginH2}</h2>
          <p>{s.beginP}</p>
          <p>
            <a
              className="btn"
              href={getRouteHref('contact')}
              onClick={makeNavHandler(onNavigate, 'contact')}
            >
              {s.beginBtn}
            </a>
          </p>
          <div className="gridlinks">
            <a
              href={getRouteHref('services')}
              onClick={makeNavHandler(onNavigate, 'services')}
            >
              {s.linkTree} ↗
            </a>
            <a
              href={getRouteHref('approach')}
              onClick={makeNavHandler(onNavigate, 'approach')}
            >
              {s.linkApproach} ↗
            </a>
          </div>
        </article>
      </section>
    </>
  );
}

export function ContactView({ t, onNavigate }: ViewProps) {
  const c = t.contact;

  return (
    <>
      <Breadcrumb
        items={[{ label: t.sharedTopic.homeCrumb, route: 'home' }, { label: c.crumb }]}
        onNavigate={onNavigate}
      />
      <section className="pagehead view-enter">
        <img src={APP_IMAGES.backdrop} alt="" aria-hidden="true" className="pagehead-bg" />
        <span className="eyebrow">{c.eyebrow}</span>
        <h1>{c.h1}</h1>
        <p>{c.lead}</p>
      </section>
      <section className="content view-enter">
        <ContactSection t={t} />
      </section>
    </>
  );
}

export function LegalView({
  t,
  docKey,
  onNavigate,
}: ViewProps & { docKey: 'privacy' | 'accessibility' }) {
  const doc = t[docKey];

  return (
    <>
      <Breadcrumb
        items={[{ label: t.sharedTopic.homeCrumb, route: 'home' }, { label: doc.crumb }]}
        onNavigate={onNavigate}
      />
      <section className="pagehead view-enter">
        <img src={APP_IMAGES.backdrop} alt="" aria-hidden="true" className="pagehead-bg" />
        <span className="eyebrow">{doc.crumb}</span>
        <h1>{doc.h1}</h1>
        <p>{doc.lead}</p>
      </section>
      <section className="content view-enter">
        <article>
          {doc.sections.map((section) => (
            <div key={section.h}>
              <h2>{section.h}</h2>
              <p>{section.p}</p>
            </div>
          ))}
        </article>
      </section>
    </>
  );
}
