export interface UI {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    label: string;
    services: string;
    portfolio: string;
    resumes: string;
    contacts: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    greeting: string;
    available: string;
    ctaResumes: string;
    ctaContact: string;
  };
  sections: {
    about: string;
    services: string;
    resumes: string;
    portfolio: string;
    achievements: string;
    whyMe: string;
    experience: string;
    education: string;
    contacts: string;
    competencies: string;
    stack: string;
  };
  labels: {
    keyTech: string;
    stack: string;
    allResumes: string;
    backToPortfolio: string;
    print: string;
    otherResumes: string;
    location: string;
    present: string;
    email: string;
    phone: string;
    telegram: string;
    github: string;
    highlights: string;
    openResume: string;
    openPortfolio: string;
    showAllTags: string;
    tags: string;
    close: string;
    previous: string;
    next: string;
    skipToContent: string;
  };
  theme: {
    toggle: string;
    dark: string;
    light: string;
  };
  language: {
    label: string;
    switchTo: string;
  };
  footer: {
    copyright: string;
    builtWith: string;
    sourceCode: string;
  };
  variantDescriptions: Record<string, string>;
  focusLabels: Record<string, string>;
  contactIntro: string;
  resumeNote: string;
  services: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    includes: string;
    details: string;
    cases: string;
    viewPortfolio: string;
    priceLabel: string;
    timelineLabel: string;
    teaserLead: string;
    teaserCta: string;
    processTitle: string;
    processLead: string;
    faqTitle: string;
    faqLead: string;
    ctaTitle: string;
    ctaLead: string;
    ctaButton: string;
    backHome: string;
  };
  notFound: {
    title: string;
    text: string;
    home: string;
  };
}
