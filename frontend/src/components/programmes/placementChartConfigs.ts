export interface PlacementChartZoneConfig {
  matchKeys: string[];
  display: string;
  industry: string;
  partTime: number;
  internship: number;
  fullTime: number;
  /** Optional real syllabus focus shown in tooltip when verified track percentages are unavailable. */
  focus?: string;
}

export interface PlacementHighlightCard {
  tag: string;
  title: string;
  description: string;
}

export interface PlacementReportConfig {
  chartHeading: string;
  ariaLabel: string;
  /** When false, endpoint labels and tooltips avoid displaying unverified percentages. */
  showVerifiedPercentages: boolean;
  footnote: string;
  mobileHint: string;
  emptySelectionHint: string;
  zones: PlacementChartZoneConfig[];
  endpointLabels: {
    partTime: string;
    fullTime: string;
    internship: string;
  };
  highlightCards?: PlacementHighlightCard[];
  srOnlyHighlightsHeading: string;
}

export const DGM_PLACEMENT_CONFIG: PlacementReportConfig = {
  chartHeading: 'Digital Marketing Tracks and Curriculum Focus Areas',
  ariaLabel:
    'Illustrative three-line trend preview across Digital Growth and Marketing tracks: SEO and AEO, Social Media, Paid Ads, Content, Analytics, and Brand Strategy. Verified track-wise placement percentages are pending review.',
  showVerifiedPercentages: false,
  footnote:
    'Illustrative trend preview across Digital Marketing tracks — *verified track-wise placement and internship percentages are pending review.',
  mobileHint: 'Swipe horizontally to view all tracks · Tap any track for skills',
  emptySelectionHint: 'Swipe horizontally to view all tracks · Tap any track for skills',
  endpointLabels: {
    partTime: 'Part-Time*',
    fullTime: 'Full-Time*',
    internship: 'Internship*',
  },
  srOnlyHighlightsHeading: 'Digital Growth and Marketing Programme Highlights',
  zones: [
    {
      matchKeys: ['SEO'],
      display: 'SEO Specialist',
      industry: 'SEO & AEO',
      partTime: 14,
      internship: 24,
      fullTime: 38,
      focus: 'Technical SEO, AEO, GEO, Search Console & Backlinks',
    },
    {
      matchKeys: ['SOCIAL'],
      display: 'Social Mgr.',
      industry: 'Social Media',
      partTime: 17,
      internship: 31,
      fullTime: 46,
      focus: 'Instagram Reels, YouTube SEO, LinkedIn B2B & Brand Voice',
    },
    {
      matchKeys: ['PAID', 'ADS'],
      display: 'Perf. Mktg.',
      industry: 'Paid Ads',
      partTime: 21,
      internship: 36,
      fullTime: 52,
      focus: 'Google & Meta Ads Architecture, Bidding, Scaling & ROI',
    },
    {
      matchKeys: ['CONTENT'],
      display: 'Content Lead',
      industry: 'Content',
      partTime: 19,
      internship: 33,
      fullTime: 49,
      focus: 'AI-Powered Content Strategy, Copywriting & Funnels',
    },
    {
      matchKeys: ['ANALYTICS'],
      display: 'Mktg. Analyst',
      industry: 'Analytics',
      partTime: 25,
      internship: 41,
      fullTime: 58,
      focus: 'Google Analytics, Meta Pixel, Excel & Power BI Reporting',
    },
    {
      matchKeys: ['BRAND'],
      display: 'Brand Manager',
      industry: 'Brand Strategy',
      partTime: 28,
      internship: 46,
      fullTime: 64,
      focus: 'Brand Positioning, CRM Automation & Growth Strategy',
    },
  ],
  highlightCards: [
    {
      tag: '1 · CORE CURRICULUM',
      title: 'AI-Ready SEO, Paid Ads & Content Strategy',
      description:
        'Hands-on training in technical SEO, AEO & GEO, social media strategy, Google & Meta Ads architecture, and AI-powered content workflows.',
    },
    {
      tag: '2 · ANALYTICS & TOOLS',
      title: 'Marketing Analytics with GA, Excel & Power BI',
      description:
        'Build measurement and reporting fluency across Google Analytics, Meta Pixel, Google Search Console, Tag Manager, Canva, and dashboarding tools.',
    },
    {
      tag: '3 · CAREER PATHWAYS',
      title: 'Roles Across Performance, Brand & Growth',
      description:
        'Prepares learners for paths including Digital Marketing Executive, SEO Specialist, Social Media Manager, Performance Marketing Specialist, and Marketing Analyst.',
    },
  ],
};

export const TBM_PLACEMENT_CONFIG: PlacementReportConfig = {
  chartHeading: 'Technology & Business Management Tracks and Curriculum Focus Areas',
  ariaLabel:
    'Illustrative three-line trend preview across Technology and Business Management tracks: Product Management, System Design, Cloud and DevOps, Analytics, AI and Strategy, and Leadership. Verified track-wise placement percentages are pending review.',
  showVerifiedPercentages: false,
  footnote:
    'Illustrative trend preview across Technology & Business Management tracks — *verified track-wise placement and advancement percentages are pending review.',
  mobileHint: 'Swipe horizontally to view all tracks · Tap any track for skills',
  emptySelectionHint: 'Swipe horizontally to view all tracks · Tap any track for skills',
  endpointLabels: {
    partTime: 'Part-Time*',
    fullTime: 'Full-Time*',
    internship: 'Internship*',
  },
  srOnlyHighlightsHeading: 'Technology & Business Management Programme Highlights',
  zones: [
    {
      matchKeys: ['PRODUCT'],
      display: 'Product Mgr.',
      industry: 'Product Mgmt',
      partTime: 13,
      internship: 27,
      fullTime: 42,
      focus: 'Agile Methodology, Roadmapping, Jira & Figma',
    },
    {
      matchKeys: ['SYSTEM', 'TECH'],
      display: 'Tech Lead',
      industry: 'System Design',
      partTime: 19,
      internship: 33,
      fullTime: 48,
      focus: 'Data Structures, API Development & Microservices',
    },
    {
      matchKeys: ['CLOUD', 'DEVOPS'],
      display: 'Cloud Architect',
      industry: 'Cloud & DevOps',
      partTime: 23,
      internship: 39,
      fullTime: 55,
      focus: 'Cloud Computing, AWS, Docker & DevOps Practices',
    },
    {
      matchKeys: ['ANALYTICS'],
      display: 'Biz. Analyst',
      industry: 'Analytics',
      partTime: 21,
      internship: 36,
      fullTime: 52,
      focus: 'Business Analytics, Budgeting, Risk & Financial Modeling',
    },
    {
      matchKeys: ['STRATEGY', 'AI'],
      display: 'Tech Strategist',
      industry: 'AI & Strategy',
      partTime: 27,
      internship: 43,
      fullTime: 60,
      focus: 'AI Workflows, Digital Transformation & Startup Scaling',
    },
    {
      matchKeys: ['LEADERSHIP'],
      display: 'Director / VP',
      industry: 'Leadership',
      partTime: 30,
      internship: 49,
      fullTime: 66,
      focus: 'Team Leadership, Board Governance & C-Suite Strategy',
    },
  ],
  highlightCards: [
    {
      tag: '1 · TECHNOLOGY & PRODUCT',
      title: 'Product Management, System Design & Cloud',
      description:
        'Develop practical foundations across Agile Methodology, Product Management, Data Structures, System Design, API Development, Microservices, DevOps, and Cloud Computing.',
    },
    {
      tag: '2 · STRATEGY & ANALYTICS',
      title: 'Business Analytics, Finance & AI Workflows',
      description:
        'Combine Strategic Planning, Budgeting, Risk Management, Financial Modeling, and Market Analysis using tools including AWS, Docker, Jira, and Figma.',
    },
    {
      tag: '3 · LEADERSHIP PATHWAYS',
      title: 'Technology Management & Executive Tracks',
      description:
        'Aligned with tracks in Product Management, Tech Startup Scaling, AI & Tech Strategy, and C-Suite Strategic Leadership through case studies and executive projects.',
    },
  ],
};

export const PLACEMENT_CONFIG_BY_SLUG: Record<string, PlacementReportConfig> = {
  'digital-growth-and-marketing': DGM_PLACEMENT_CONFIG,
  'technology-and-business-management': TBM_PLACEMENT_CONFIG,
};
