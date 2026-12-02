import type { ProgramKey } from "./types";

// SEO metadata for each course page — title, description, keywords.
// These are hand-crafted for search engine optimisation (titles <60 chars,
// descriptions <160 chars). Centralised here so all course data lives in
// programmes-data/ and page.tsx stays free of raw data.

export interface CourseSeoData {
  title: string;
  description: string;
  keywords: string[];
}

export const courseSeoMetadata: Record<ProgramKey, CourseSeoData> = {
  "certified-business-accountant": {
    title: "Accounting Course in Kolkata + Paid Internship - Charters’ Union",
    description:
      "7-month Certified Business Accountant (CBA™) program in Kolkata: Tally, GST, TDS, SAP and USCMA-aligned finance, plus a 4-month paid internship. Free demo class.",
    keywords: [
      "business accounting course",
      "CBA certification",
      "corporate accounting training",
      "finance FP&A roles",
      "US-CMA CPA training",
      "ACCA training Kolkata",
      "Charters' Union CBA",
    ],
  },
  "digital-growth-and-marketing": {
    title: "Digital Marketing Course Kolkata + Paid Internship - Charters’ Union",
    description:
      "7-month Digital Growth & Marketing (DGM™) program in Kolkata: SEO, Google and Meta Ads, GA4, AI tools and a 4-month paid internship. Book a free demo class.",
    keywords: [
      "digital marketing course",
      "DGM certification",
      "growth marketing training",
      "SEO SEM course",
      "brand management training",
      "marketing analytics course",
      "Charters' Union DGM",
    ],
  },
  "technology-and-business-management": {
    title: "PGP in Technology & Business Management in Kolkata",
    description:
      "Study technology and business management in Kolkata through AI-integrated coursework, Harvard-style case studies and a six-month paid global internship.",
    keywords: [
      "technology management course",
      "TBM certification",
      "business technology training",
      "product management course",
      "IT leadership program",
      "tech MBA training",
      "Charters' Union TBM",
    ],
  },
};
