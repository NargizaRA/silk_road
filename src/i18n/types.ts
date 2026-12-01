import type {
  EventCategoryId,
  EventFormat,
  HeroSlide,
  PageId,
  ProgramField,
  RoadmapPhase,
  SubPageId,
  TextCardItem,
} from '@/types/navigation';

export interface SiteDictionary {
  meta: {
    siteTitle: string;
    homeTitle: string;
    description: string;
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
    roadmapEyebrow: string;
    roadmapTitle: string;
    roadmapFootnote: string;
    phasePrefix: string;
    phases: RoadmapPhase[];
  };
  subpageHeaders: Record<SubPageId, { title: string; subtitle: string }>;
  about: {
    visionEyebrow: string;
    visionTitleLine1: string;
    visionTitleLine2: string;
    visionLead: string;
    visionBody: string;
    visionImageAlt: string;
    principlesTitle: string;
    principles: TextCardItem[];
    orgEyebrow: string;
    orgTitle: string;
    orgBody: string;
    orgPillars: TextCardItem[];
  };
  programs: {
    intro: string;
    fields: ProgramField[];
    knowledgeEyebrow: string;
    knowledgeTitle: string;
    knowledgeBody: string;
    knowledgeCta: string;
    knowledgeTopic: string;
  };
  events: {
    tabsAriaLabel: string;
    tabPlanned: string;
    tabArchive: string;
    archiveEyebrow: string;
    archiveTitle: string;
    archiveBody: string;
    plannedDisclaimer: string;
    categories: Record<EventCategoryId, string>;
    badgeInPlanning: string;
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
    intro: string;
    actionsEyebrow: string;
    actionsHint: string;
    memberButtonLabel: string;
    memberButtonSublabel: string;
    donateButtonLabel: string;
    donateButtonSublabel: string;
    generalModeLabel: string;
    messageTabLabel: string;
    messageButtonSublabel: string;
    receiptEmailNote: string;
    previewNotice: string;
    formTitle: string;
    memberFormTitle: string;
    memberFormInfo: string;
    memberTypeLabel: string;
    memberTypes: {
      individual: string;
      supporter: string;
      corporate: string;
    };
    memberTopic: string;
    memberSubmitCta: string;
    donateFormTitle: string;
    donateFormInfo: string;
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
    bankPlaceholderNotice: string;
    simplifiedReceiptTitle: string;
    simplifiedReceiptBody: string;
    simplifiedReceiptCta: string;
    officialReceiptStepsTitle: string;
    officialReceiptStep1: string;
    officialReceiptStep2: string;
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
    stayConnectedBody: string;
    exchangeCta: string;
    exchangeTopic: string;
    copyrightSuffix: string;
    imprintLabel: string;
    privacyLabel: string;
    imprintText: string;
    privacyText: string;
  };
}
