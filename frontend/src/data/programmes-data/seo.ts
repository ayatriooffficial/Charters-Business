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
    title: "Corporate Accounting Course in Kolkata with Paid Internship - Charters’Union",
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
    title: "PGP in Technology & Business Management Kolkata | HBS IIMA Aligned | 6-Month Global Internship | AI-Integrated",
    description:
      "12-month PGP in Technology & Business Management in Kolkata. Built on HBS, IIMA & Masters Union benchmark curriculum with Harvard-style case studies. AI-integrated across all modules. 6-month paid global internship in 7 countries. Corporate leadership and communication training. For BA/BBA/BCom graduates targeting business and technology leadership careers.",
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
