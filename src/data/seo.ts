import { CONTENT } from './content';
import { SITE_URL, VALID_TOPICS, getCanonicalUrl } from '../lib/routing';
import type { Lang, RouteId, TopicKey } from '../types';

export const SEO_LASTMOD = '2026-12-22';

const PORTRAIT_IMAGE_URL = `${SITE_URL}/assets/aistudio/bar-cohen-portrait_da7d7f22.webp`;
const CLINIC_NOOK_IMAGE_URL = `${SITE_URL}/assets/aistudio/quiet-garden-reading-nook_29a45fc9.webp`;
const WHATSAPP_URL = 'https://wa.me/972546569895';

export interface RouteSeoEntry {
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  ogType: 'website' | 'article';
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

export const SEO_DATA: Record<Lang, Record<RouteId, RouteSeoEntry>> = {
  he: {
    home: {
      title: 'בר כהן | פסיכותרפיה אינטגרטיבית במודיעין',
      description:
        'פסיכותרפיה אינטגרטיבית למבוגרים במודיעין ואונליין. ליווי בחרדה, דיכאון, טראומה, זוגיות ומשברי חיים בעברית ובאנגלית. לתיאום שיחת היכרות.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'בר כהן — פסיכותרפיסטית אינטגרטיבית במודיעין',
      ogType: 'website',
      changefreq: 'weekly',
      priority: '1.0',
    },
    about: {
      title: 'אודות בר כהן | פסיכותרפיסטית אינטגרטיבית במודיעין',
      description:
        'הכירו את בר כהן (M.A., CIIS): פסיכותרפיסטית אינטגרטיבית במודיעין המשלבת גשטלט, הוקומי ו-AEDP לטיפול במבוגרים בעברית ובאנגלית.',
      ogImage: CLINIC_NOOK_IMAGE_URL,
      ogImageAlt: 'פינת קריאה שקטה בקליניקה של בר כהן במודיעין',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    services: {
      title: 'עץ החיים — מפת תחומי טיפול | בר כהן פסיכותרפיה',
      description:
        'מפה אינטראקטיבית של תחומי הטיפול בקליניקה במודיעין: חרדה, טראומה, דיכאון, מערכות יחסים, משברי חיים וגישות טיפוליות למבוגרים.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'עץ החיים — מפת תחומי הטיפול של בר כהן',
      ogType: 'website',
      changefreq: 'monthly',
      priority: '0.9',
    },
    topics: {
      title: 'כל תחומי הטיפול במודיעין | בר כהן פסיכותרפיה',
      description:
        'סקירה מלאה של תחומי הטיפול בקליניקה של בר כהן במודיעין ואונליין: חרדה ולחץ, טראומה וגוף, דיכאון ואבל, זוגיות ומשברי חיים.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'תחומי הטיפול בקליניקה של בר כהן במודיעין',
      ogType: 'website',
      changefreq: 'monthly',
      priority: '0.9',
    },
    anxiety: {
      title: 'טיפול בחרדה, פאניקה ולחץ במודיעין | בר כהן',
      description:
        'טיפול רגשי בחרדה, התקפי פאניקה, דאגנות יתר, שחיקה וקשיי שינה למבוגרים במודיעין ואונליין. גישה אינטגרטיבית, גשטלט והוקומי.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'טיפול בחרדה ולחץ במודיעין — בר כהן',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    trauma: {
      title: 'טיפול בטראומה, PTSD וכאב כרוני במודיעין | בר כהן',
      description:
        'ליווי עדין ומכבד לטראומה מורכבת, פוסט טראומה, כאב כרוני ויוצאי מילואים במודיעין ואונליין, בשילוב פסיכותרפיה גופנית (הוקומי).',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'טיפול בטראומה וכאב כרוני במודיעין — בר כהן',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    depression: {
      title: 'טיפול בדיכאון, בדידות ואבל במודיעין | בר כהן',
      description:
        'פסיכותרפיה למבוגרים המתמודדים עם דיכאון, מצב רוח ירוד, בדידות, אבל, אובדן ודיכאון לאחר לידה במודיעין או במפגשי אונליין.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'טיפול בדיכאון ואבל במודיעין — בר כהן',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    relationships: {
      title: 'טיפול בקשיים בזוגיות ומערכות יחסים במודיעין | בר כהן',
      description:
        'טיפול פרטני בזוגיות, דפוסי התקשרות, הצבת גבולות, משברי אמון, בגידה, פרידה וגירושין במודיעין ואונליין בעברית ובאנגלית.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'טיפול במערכות יחסים במודיעין — בר כהן',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    transitions: {
      title: 'ליווי רגשי במשברי חיים ומעברים במודיעין | בר כהן',
      description:
        'טיפול רגשי במשבר אמצע החיים, הורות, שינוי קריירה, צעירים וסטודנטים וטיפול בהורה מזדקן במודיעין או באופן מקוון.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'ליווי במשברי חיים ומעברים במודיעין — בר כהן',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    approach: {
      title: 'הגישה הטיפולית: אינטגרטיבית, גשטלט והוקומי | בר כהן',
      description:
        'פסיכותרפיה אינטגרטיבית למבוגרים במודיעין המשלבת גשטלט, הוקומי, AEDP ומיינדפולנס — חיבור גוף ונפש בקצב מותאם אישית.',
      ogImage: CLINIC_NOOK_IMAGE_URL,
      ogImageAlt: 'הגישה הטיפולית של בר כהן במודיעין',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    contact: {
      title: 'צור קשר לשיחת היכרות במודיעין | בר כהן פסיכותרפיה',
      description:
        'צרו קשר לשיחת היכרות טלפונית קצרה ללא עלות או שלחו הודעת וואטסאפ לתיאום טיפול רגשי פרונטלי במודיעין או אונליין.',
      ogImage: CLINIC_NOOK_IMAGE_URL,
      ogImageAlt: 'יצירת קשר עם בר כהן — קליניקה במודיעין',
      ogType: 'website',
      changefreq: 'monthly',
      priority: '0.9',
    },
    privacy: {
      title: 'מדיניות פרטיות | בר כהן פסיכותרפיה',
      description:
        'מדיניות הפרטיות והסודיות המקצועית של אתר הקליניקה של בר כהן לפסיכותרפיה אינטגרטיבית במודיעין.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'מדיניות פרטיות — בר כהן פסיכותרפיה',
      ogType: 'article',
      changefreq: 'yearly',
      priority: '0.3',
    },
    accessibility: {
      title: 'הצהרת נגישות | בר כהן פסיכותרפיה',
      description:
        'הצהרת הנגישות של אתר בר כהן פסיכותרפיה אינטגרטיבית במודיעין בהתאם לתקן ת״י 5568 רמה AA ו-WCAG 2.1.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'הצהרת נגישות — בר כהן פסיכותרפיה',
      ogType: 'article',
      changefreq: 'yearly',
      priority: '0.3',
    },
  },
  en: {
    home: {
      title: 'Bar Cohen | Integrative Psychotherapy in Modiin',
      description:
        'Integrative psychotherapy for adults in Modiin and online. Support for anxiety, trauma, depression, relationships, and life transitions in Hebrew and English.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'Bar Cohen — Integrative Psychotherapist in Modiin',
      ogType: 'website',
      changefreq: 'weekly',
      priority: '1.0',
    },
    about: {
      title: 'About Bar Cohen | Integrative Psychotherapist in Modiin',
      description:
        'Meet Bar Cohen (M.A., CIIS): integrative psychotherapist in Modiin blending Gestalt, Hakomi, and AEDP for adults in Hebrew and English.',
      ogImage: CLINIC_NOOK_IMAGE_URL,
      ogImageAlt: 'Quiet reading nook at Bar Cohen clinic in Modiin',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    services: {
      title: 'Tree of Life — Therapy Areas Map | Bar Cohen Psychotherapy',
      description:
        'Explore therapy areas in Modiin and online through an interactive map covering anxiety, trauma, depression, relationships, and life transitions.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'Tree of Life interactive therapy map — Bar Cohen',
      ogType: 'website',
      changefreq: 'monthly',
      priority: '0.9',
    },
    topics: {
      title: 'All Therapy Areas in Modiin | Bar Cohen Psychotherapy',
      description:
        'Overview of psychotherapy services for adults in Modiin and online: anxiety, trauma, depression, relationships, transitions, and integrative approach.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'Therapy areas at Bar Cohen clinic in Modiin',
      ogType: 'website',
      changefreq: 'monthly',
      priority: '0.9',
    },
    anxiety: {
      title: 'Anxiety, Panic & Stress Therapy in Modiin | Bar Cohen',
      description:
        'Compassionate therapy for anxiety, panic attacks, chronic worry, burnout, and stress-related sleep issues in Modiin and online.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'Anxiety and stress therapy in Modiin — Bar Cohen',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    trauma: {
      title: 'Trauma, PTSD & Chronic Pain Therapy in Modiin | Bar Cohen',
      description:
        'Gentle trauma-informed therapy for PTSD, complex trauma, chronic pain, and reservists in Modiin and online, integrating Hakomi somatic work.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'Trauma and somatic therapy in Modiin — Bar Cohen',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    depression: {
      title: 'Depression, Grief & Loss Therapy in Modiin | Bar Cohen',
      description:
        'Individual therapy for depression, loneliness, grief, bereavement, and postpartum emotional challenges in Modiin and online.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'Depression and grief therapy in Modiin — Bar Cohen',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    relationships: {
      title: 'Relationship & Family Therapy in Modiin | Bar Cohen',
      description:
        'Individual therapy for relationship patterns, attachment, boundaries, betrayal, separation, and divorce in Modiin and online.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'Relationship therapy in Modiin — Bar Cohen',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    transitions: {
      title: 'Life Transitions & Crisis Support in Modiin | Bar Cohen',
      description:
        'Emotional support through parenting, midlife transitions, career shifts, young adulthood, and caring for aging parents in Modiin and online.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'Life transitions therapy in Modiin — Bar Cohen',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    approach: {
      title: 'Therapeutic Approach: Gestalt, Hakomi & AEDP | Bar Cohen',
      description:
        'Integrative psychotherapy combining Gestalt, Hakomi somatic psychology, AEDP, and mindfulness in Modiin and online.',
      ogImage: CLINIC_NOOK_IMAGE_URL,
      ogImageAlt: 'Integrative psychotherapy approach — Bar Cohen',
      ogType: 'article',
      changefreq: 'monthly',
      priority: '0.8',
    },
    contact: {
      title: 'Contact & Free Intro Call | Bar Cohen Psychotherapy Modiin',
      description:
        'Reach out via WhatsApp to schedule a brief free introductory call for adult psychotherapy in Modiin or online.',
      ogImage: CLINIC_NOOK_IMAGE_URL,
      ogImageAlt: 'Contact Bar Cohen Psychotherapy in Modiin',
      ogType: 'website',
      changefreq: 'monthly',
      priority: '0.9',
    },
    privacy: {
      title: 'Privacy Policy | Bar Cohen Psychotherapy',
      description:
        'Privacy and professional confidentiality information for Bar Cohen Integrative Psychotherapy in Modiin.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'Privacy Policy — Bar Cohen Psychotherapy',
      ogType: 'article',
      changefreq: 'yearly',
      priority: '0.3',
    },
    accessibility: {
      title: 'Accessibility Statement | Bar Cohen Psychotherapy',
      description:
        'Accessibility statement for Bar Cohen Integrative Psychotherapy, adhering to Israeli Standard 5568 Level AA and WCAG 2.1.',
      ogImage: PORTRAIT_IMAGE_URL,
      ogImageAlt: 'Accessibility Statement — Bar Cohen Psychotherapy',
      ogType: 'article',
      changefreq: 'yearly',
      priority: '0.3',
    },
  },
};

function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildJsonLd(route: RouteId, lang: Lang) {
  const bundle = CONTENT[lang];
  const seo = SEO_DATA[lang][route];
  const pageUrl = getCanonicalUrl(route);
  const homeUrl = getCanonicalUrl('home');
  const businessId = `${homeUrl}#practice`;
  const personId = `${homeUrl}#bar-cohen`;

  const businessEntity = {
    '@type': ['MedicalBusiness', 'LocalBusiness'],
    '@id': businessId,
    name: bundle.brandFull,
    alternateName: lang === 'he' ? 'Bar Cohen Psychotherapy' : 'בר כהן פסיכותרפיה',
    description: SEO_DATA[lang].home.description,
    url: homeUrl,
    image: PORTRAIT_IMAGE_URL,
    availableLanguage: ['he', 'en'],
    medicalSpecialty: 'Psychiatric',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: lang === 'he' ? 'מודיעין-מכבים-רעות' : 'Modiin-Maccabim-Reut',
      addressRegion: lang === 'he' ? 'מרכז' : 'Central District',
      addressCountry: 'IL',
    },
    areaServed: [
      {
        '@type': 'City',
        name: lang === 'he' ? 'מודיעין' : 'Modiin',
      },
      {
        '@type': 'Country',
        name: lang === 'he' ? 'ישראל' : 'Israel',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'appointments',
      availableLanguage: ['Hebrew', 'English'],
      url: WHATSAPP_URL,
    },
    sameAs: [WHATSAPP_URL],
    founder: { '@id': personId },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: bundle.footer.topicsTitle,
      itemListElement: bundle.cards.map((card) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: card.title,
          description: card.desc,
          url: getCanonicalUrl(card.route),
        },
      })),
    },
  };

  const personEntity = {
    '@type': 'Person',
    '@id': personId,
    name: lang === 'he' ? 'בר כהן' : 'Bar Cohen',
    alternateName: lang === 'he' ? 'Bar Cohen' : 'בר כהן',
    jobTitle:
      lang === 'he' ? 'פסיכותרפיסטית אינטגרטיבית' : 'Integrative Psychotherapist',
    description: bundle.about.p1,
    image: PORTRAIT_IMAGE_URL,
    url: getCanonicalUrl('about'),
    knowsLanguage: ['he', 'en'],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'California Institute of Integral Studies (CIIS)',
    },
    knowsAbout:
      lang === 'he'
        ? [
            'פסיכותרפיה אינטגרטיבית',
            'גשטלט',
            'הוקומי',
            'AEDP',
            'טיפול בחרדה',
            'טיפול בטראומה',
            'טיפול בדיכאון',
            'מיינדפולנס',
          ]
        : [
            'Integrative Psychotherapy',
            'Gestalt Therapy',
            'Hakomi Method',
            'AEDP',
            'Anxiety Therapy',
            'Trauma Therapy',
            'Depression Therapy',
            'Mindfulness',
          ],
    worksFor: { '@id': businessId },
  };

  const graph: Record<string, unknown>[] = [];

  if (route === 'home') {
    graph.push(
      {
        '@type': 'WebSite',
        '@id': `${homeUrl}#website`,
        url: homeUrl,
        name: bundle.brandFull,
        description: seo.description,
        inLanguage: lang,
        publisher: { '@id': businessId },
      },
      businessEntity,
      personEntity
    );
  } else if (route === 'about') {
    graph.push(
      {
        '@type': 'AboutPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo.title,
        description: seo.description,
        inLanguage: lang,
        mainEntity: { '@id': personId },
      },
      personEntity,
      businessEntity,
      buildBreadcrumbSchema([
        { name: bundle.sharedTopic.homeCrumb, url: homeUrl },
        { name: bundle.about.crumb, url: pageUrl },
      ])
    );
  } else if (route === 'services' || route === 'topics') {
    const crumbName = route === 'services' ? bundle.tree.crumb : bundle.topicsDir.eyebrow;
    graph.push(
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo.title,
        description: seo.description,
        inLanguage: lang,
        about: { '@id': businessId },
      },
      {
        '@type': 'ItemList',
        name: route === 'services' ? bundle.tree.h1 : bundle.topicsDir.h1,
        itemListElement: bundle.cards.map((card, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: card.title,
          url: getCanonicalUrl(card.route),
        })),
      },
      buildBreadcrumbSchema([
        { name: bundle.sharedTopic.homeCrumb, url: homeUrl },
        { name: crumbName, url: pageUrl },
      ])
    );
  } else if (route === 'contact') {
    graph.push(
      {
        '@type': 'ContactPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo.title,
        description: seo.description,
        inLanguage: lang,
        mainEntity: { '@id': businessId },
      },
      businessEntity,
      buildBreadcrumbSchema([
        { name: bundle.sharedTopic.homeCrumb, url: homeUrl },
        { name: bundle.contact.crumb, url: pageUrl },
      ])
    );
  } else if (route === 'privacy' || route === 'accessibility') {
    const doc = bundle[route];
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo.title,
        description: seo.description,
        inLanguage: lang,
      },
      buildBreadcrumbSchema([
        { name: bundle.sharedTopic.homeCrumb, url: homeUrl },
        { name: doc.crumb, url: pageUrl },
      ])
    );
  } else if (VALID_TOPICS.includes(route as TopicKey)) {
    const topic = bundle.pages[route as TopicKey];
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo.title,
        description: seo.description,
        inLanguage: lang,
        about: { '@id': `${pageUrl}#service` },
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: topic.h1,
        serviceType: topic.eyebrow,
        description: topic.lead,
        url: pageUrl,
        provider: { '@id': businessId },
        availableLanguage: ['he', 'en'],
        areaServed: [
          { '@type': 'City', name: lang === 'he' ? 'מודיעין' : 'Modiin' },
          { '@type': 'Country', name: lang === 'he' ? 'ישראל' : 'Israel' },
        ],
      },
      buildBreadcrumbSchema([
        { name: bundle.sharedTopic.homeCrumb, url: homeUrl },
        { name: bundle.sharedTopic.topicsCrumb, url: getCanonicalUrl('topics') },
        { name: topic.crumb, url: pageUrl },
      ])
    );
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function getRouteSeo(route: RouteId, lang: Lang) {
  const entry = SEO_DATA[lang][route];
  return {
    ...entry,
    canonicalUrl: getCanonicalUrl(route),
    siteName: lang === 'he' ? 'בר כהן | פסיכותרפיה אינטגרטיבית' : 'Bar Cohen | Integrative Psychotherapy',
    ogLocale: lang === 'he' ? 'he_IL' : 'en_US',
    ogLocaleAlternate: lang === 'he' ? 'en_US' : 'he_IL',
    jsonLd: buildJsonLd(route, lang),
  };
}
