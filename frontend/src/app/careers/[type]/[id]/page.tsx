import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CareerDetailPageClient from './CareerDetailClient';
import { getJobById, getInternshipById } from '@/lib/server/api';
import { generateStandardPageSchemas } from '@/lib/schema';
import { getCareerPostingSchema } from './posting-schema';

interface Props {
  params: Promise<{ type: string; id: string }>;
}

async function getItemData(type: string, id: string) {
  const isJobs = type === 'jobs';
  try {
    const response = isJobs ? await getJobById(id) : await getInternshipById(id);
    if (response && response.success && response.data) {
      return response.data;
    }
  } catch (error) {
    console.error('Error fetching career item data:', error);
  }
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type, id } = await params;

  if (type !== 'jobs' && type !== 'internships') {
    return {};
  }

  const item = await getItemData(type, id);
  const isJobs = type === 'jobs';
  const company = item?.company?.trim() || "Charters' Union";

  const cleanDescription = item?.description
    ? item.description.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().substring(0, 150) + "..."
    : `Apply for the ${item?.title || 'position'} position at ${company}.`;

  const title = item
    ? `${item.title} - ${isJobs ? 'Jobs' : 'Internships'} at ${company}`
    : `Career Opportunity - ${isJobs ? 'Jobs' : 'Internships'} at ${company}`;

  const description = `Apply for the ${item?.title || 'role'} ${isJobs ? 'job' : 'internship'} at ${company}. ${cleanDescription}`;
  const canonicalUrl = `https://chartersunion.com/careers/${type}/${encodeURIComponent(id)}`;
  const imageUrl =
    "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784325608/Young_Charters_are_at_top_company_gncn4o_q7ifkq.avif";

  const keywords = item
    ? [
      `${item.title}`,
      isJobs ? "job at Charters Union" : "internship at Charters Union",
      item.location,
      item.category,
    ]
    : isJobs
      ? ["jobs at Charters Union", "career opportunities"]
      : ["internships at Charters Union", "internship opportunities"];

  return {
    title: item?.title || (isJobs ? "Job Opportunity" : "Internship Opportunity"),
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Charters' Union",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function CareerDetailPage({ params }: Props) {
  const { type, id } = await params;

  if (type !== 'jobs' && type !== 'internships') {
    notFound();
  }

  const item = await getItemData(type, id);

  if (!item) {
    notFound();
  }

  const path = `/careers/${type}/${encodeURIComponent(id)}`;
  const url = `https://chartersunion.com${path}`;
  const jobSchema = getCareerPostingSchema(item, url, type === 'jobs');
  const company = item.company?.trim() || "Charters' Union";

  const consolidatedSchema = generateStandardPageSchemas({
    path,
    name: `${item.title} | ${type === 'jobs' ? 'Jobs' : 'Internships'} at ${company}`,
    description:
      item.description?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().substring(0, 155) ||
      `Apply for the ${item.title} ${type === 'jobs' ? 'job' : 'internship'} at ${company}.`,
    breadcrumbItems: [
      { name: 'Home', url: 'https://chartersunion.com' },
      { name: 'Careers', url: 'https://chartersunion.com/careers' },
      { name: type === 'jobs' ? 'Jobs' : 'Internships', url: `https://chartersunion.com/careers/${type}` },
      { name: item.title, url },
    ],
    additionalSchemas: [jobSchema],
  });

  return (
    <>
      {/* Consolidated Page Schema */}
      <script
        id={`career-detail-page-schema-${id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(consolidatedSchema).replace(/</g, '\\u003c') }}
      />

      <CareerDetailPageClient type={type} id={id} initialItem={item} />
    </>
  );
}
