import type {
  EventCategoryId,
  EventFormat,
  HeroSlide,
  HeroSubPageId,
  PageId,
  ProgramField,
  TextCardItem,
} from '@/types/navigation';

export interface SiteDictionary {
  meta: {
    siteTitle: string;
    homeTitle: string;
  };
  topBar: {
    regions: string;
    tagline: string;
  };
  header: {
    logoAriaLabel: string;
    mainNavLabel: string;
    mobileNavLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    languageSwitcherLabel: string;
  };
  nav: Record<PageId, string>;
  hero: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    headingLine3: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    slides: HeroSlide[];
  };
  home: {
    positioningEyebrow: string;
    positioningTitleLine1: string;
    positioningTitleLine2: string;
    positioningLead: string;
    positioningBody: string;
    positioningCta: string;
    eventsEyebrow: string;
    eventsTitle: string;
    eventsAllCta: string;
    networkSplitImageAlt: string;
    networkEyebrow: string;
    networkTitle: string;
    networkBody: string;
    networkCta: string;
  };
  subpageHeaders: Record<HeroSubPageId, { title: string; subtitle: string }>;
  about: {
    visionEyebrow: string;
    visionTitleLine1: string;
    visionTitleLine2: string;
    visionBody: string;
    visionImageAlt: string;
  };
  programs: {
    intro: string;
    fields: ProgramField[];
  };
  events: {
    introEyebrow: string;
    introTitle: string;
    introBody: string;
    categories: Record<EventCategoryId, string>;
    registerInterestCta: string;
    topicPrefix: string;
    formats: EventFormat[];
  };
  network: {
    audiencesEyebrow: string;
    audiencesTitle: string;
    audiences: TextCardItem[];
    cooperationEyebrow: string;
    cooperationTitle: string;
    cooperation: TextCardItem[];
    financingEyebrow: string;
    financingTitle: string;
    financing: TextCardItem[];
  };
  contact: {
    defaultTopic: string;
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    orgName: string;
    orgRegions: string;
    actionsEyebrow: string;
    messageTabLabel: string;
    messageButtonSublabel: string;
    memberButtonLabel: string;
    memberButtonSublabel: string;
    donateButtonLabel: string;
    donateButtonSublabel: string;
    receiptEmailNote: string;
    previewNotice: string;
    formTitle: string;
    memberFormTitle: string;
    memberTypeLabel: string;
    memberTypes: {
      individual: string;
      corporate: string;
    };
    memberTopic: string;
    memberSubmitCta: string;
    donateFormTitle: string;
    donateAmountLabel: string;
    donateCustomLabel: string;
    donateCustomPlaceholder: string;
    donateReceiptLabel: string;
    donateReceiptAutoNote: string;
    donateTopic: string;
    donateSubmitCta: string;
    transferBoxTitle: string;
    transferRecipientLabel: string;
    transferReferenceLabel: string;
    transferSimpleReference: string;
    copyLabel: string;
    copiedLabel: string;
    giroCodeAlt: string;
    giroCodeCaption: string;
    simplifiedReceiptCta: string;
    addressLegend: string;
    streetLabel: string;
    postalCodeLabel: string;
    cityLabel: string;
    donateStatusHint: string;
    statusSavedTitle: string;
    statusFallbackTitle: string;
    statusSavedBody: string;
    statusFallbackBody: string;
    statusDisclaimer: string;
    sendingLabel: string;
    submitError: string;
    submitAnotherCta: string;
    fields: {
      name: string;
      email: string;
      organization: string;
      topic: string;
      message: string;
      consent: string;
    };
    submitCta: string;
  };
  ctaBanner: {
    eyebrow: string;
    title: string;
    button: string;
  };
  footer: {
    logoAriaLabel: string;
    tagline: string;
    discoverHeading: string;
    participateHeading: string;
    networkLink: string;
    partnershipLink: string;
    partnershipTopic: string;
    contactLink: string;
    stayConnectedHeading: string;
    exchangeCta: string;
    exchangeTopic: string;
    copyrightSuffix: string;
    imprintLabel: string;
    privacyLabel: string;
    imprintText: string;
    privacyText: string;
  };
}
