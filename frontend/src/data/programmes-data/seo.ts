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
    title: "Corporate Accounting Course in Kolkata - Charters' Union",
    description:
      "Master GST, TDS, TallyPrime, SAP, Indian CA with USCMA-aligned accounting & AI tools with a 4-month paid internship & 97.7% placement. Free demo class.",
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
    title: "Digital Marketing Course in Kolkata - Charters' Union",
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
    title: "PGP in Technology & Business Management - Charters' Union",
    description:
      "12-month AI-integrated PGP in Technology & Business Management in Kolkata with case studies, leadership training, and a 6-month paid internship.",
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
