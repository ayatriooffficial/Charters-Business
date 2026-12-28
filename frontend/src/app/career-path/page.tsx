import type { Metadata } from "next";
import CareerPathPageClient from "./CareerPathClient";
import { generateStandardPageSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "AI Career Path Assessment & Report",
  description:
    "Take our AI career path assessment to discover your strengths, explore customized program alignments, and receive a tailored growth plan.",
  keywords: [
    "AI career assessment",
    "career path test",
    "career guidance",
    "career planning Charters Union",
    "AI career report",
    "which career is right for me",
  ],
  alternates: {
    canonical: "https://chartersunion.com/career-path",
  },
  openGraph: {
    title: "AI Career Path Assessment & Report - Charters' Union",
    description:
      "Take our AI career path assessment to discover your strengths, explore customized program alignments, and receive a tailored growth plan.",
    url: "https://chartersunion.com/career-path",
    siteName: "Charters' Union",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/ducgcl4dg/image/upload/f_jpg,w_1200,h_630,c_fill/v1784609214/Charters-classroom_g8znqy.avif",
        width: 1200,
        height: 630,
        alt: "AI Career Path Assessment & Report - Charters' Union",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Career Path Assessment & Report - Charters' Union",
    description:
      "Take our AI career path assessment to discover your strengths, explore customized program alignments, and receive a tailored growth plan.",
    images: ["https://res.cloudinary.com/ducgcl4dg/image/upload/f_jpg,w_1200,h_630,c_fill/v1784609214/Charters-classroom_g8znqy.avif"],
  },
};

export default function CareerPathPage() {
  const consolidatedSchema = generateStandardPageSchemas({
    path: "/career-path",
    name: "AI Career Path Assessment & Report - Charters' Union",
    description:
      "Take our AI career path assessment to discover your strengths, explore customized program alignments, and receive a tailored growth plan.",
    breadcrumbItems: [
      { name: "Home", url: "https://chartersunion.com" },
      { name: "Career Path", url: "https://chartersunion.com/career-path" },
    ],
  });

  return (
    <>
      {/* Consolidated Page Schema */}
      <script
        id="career-path-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(consolidatedSchema).replace(/</g, "\\u003c") }}
      />
      <CareerPathPageClient />
    </>
  );
}
