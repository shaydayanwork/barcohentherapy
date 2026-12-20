export type Lang = 'he' | 'en';

export type TopicKey =
  | 'anxiety'
  | 'trauma'
  | 'depression'
  | 'relationships'
  | 'transitions'
  | 'approach';

export type RouteId =
  | 'home'
  | 'about'
  | 'services'
  | 'topics'
  | 'contact'
  | 'privacy'
  | 'accessibility'
  | TopicKey;

export interface NavItem {
  route: RouteId;
  label: string;
}

export interface TopicCard {
  route: TopicKey;
  num: string;
  group: string;
  title: string;
  desc: string;
}

export interface TopicPageContent {
  title: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  intro: string;
  listTitle: string;
  items: string[];
  howTitle: string;
  howText: string;
}

export interface TreeLeaf {
  label: string;
  details: string[];
}

export interface TreeBranch {
  num: string;
  color: string;
  title: string;
  desc: string;
  route: TopicKey;
  leaves: TreeLeaf[];
}

export interface LegalContent {
  title: string;
  crumb: string;
  h1: string;
  lead: string;
  sections: { h: string; p: string }[];
}

export interface LocaleBundle {
  dir: 'rtl' | 'ltr';
  brand: string;
  brandFull: string;
  topBar: string;
  skip: string;
  menu: string;
  close: string;
  cta: string;
  langSwitch: string;
  installLabel: string;
  installIOSLabel: string;
  iosGuideTitle: string;
  iosGuideStep1: string;
  iosGuideStep2: string;
  offlineLabel: string;
  backToTop: string;
  nav: NavItem[];
  mobileTabs: NavItem[];
  footer: {
    desc: string;
    navTitle: string;
    topicsTitle: string;
    privacy: string;
    accessibility: string;
  };
  waQuery: string;
  home: {
    title: string;
    eyebrow: string;
    h1: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    sub: string;
    introEyebrow: string;
    introH2: string;
    introP: string;
    introBtn: string;
    introImgAlt: string;
    treatH2: string;
    treatP: string;
    treatAll: string;
    approachEyebrow: string;
    approachH2: string;
    approachP1: string;
    approachP2: string;
    approachBtn: string;
    contactH2: string;
    contactP: string;
    principles: { num: string; label: string; text: string }[];
  };
  about: {
    title: string;
    crumb: string;
    caption: string;
    h2: string;
    p1: string;
    p2: string;
    credH3: string;
    creds: string[];
    cta: string;
    guideH2: string;
    guides: string[];
  };
  topicsDir: {
    title: string;
    eyebrow: string;
    h1: string;
    lead: string;
    readMore: string;
    callout: string;
    treeLink: string;
    approachLink: string;
  };
  cards: TopicCard[];
  pages: Record<TopicKey, TopicPageContent>;
  sharedTopic: {
    homeCrumb: string;
    topicsCrumb: string;
    callout: string;
    beginH2: string;
    beginP: string;
    beginBtn: string;
    linkTree: string;
    linkApproach: string;
  };
  tree: {
    title: string;
    crumb: string;
    eyebrow: string;
    h1: string;
    lead: string;
    key: string;
    rootTitle: string;
    rootSub: string;
    kicker: string;
    defaultTitle: string;
    defaultIntro: string;
    col1Title: string;
    col2Title: string;
    col2Text: string;
    fullLink: string;
    methodNote: string;
    startH2: string;
    startP: string;
    startBtn: string;
    filterAll: string;
    searchPlaceholder: string;
    noResults: string;
    branches: TreeBranch[];
  };
  contact: {
    title: string;
    crumb: string;
    eyebrow: string;
    h1: string;
    lead: string;
    detailsH2: string;
    city: string;
    freeNote: string;
    callBtn: string;
    waBtn: string;
    formH2: string;
    nameLabel: string;
    phoneLabel: string;
    msgLabel: string;
    msgPlaceholder: string;
    submitWaBtn: string;
    privacyNote: string;
    errMsg: string;
    okMsg: string;
    waGreeting: string;
  };
  privacy: LegalContent;
  accessibility: LegalContent;
}
