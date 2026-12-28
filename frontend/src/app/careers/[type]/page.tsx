import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getAllJobs, getAllInternships } from '@/lib/server/api';
import {
  generateBreadcrumbSchema,
  combineSchemas,
  websiteReferenceSchema,
  generateWebPageSchema,
} from '@/lib/schema';

import CareersListingClient from './CareersListingClient';

const SITE_URL = 'https://chartersunion.com';

async function getListingSchema(type: string) {
  const isJobs = type === 'jobs';

  const res = await (isJobs
    ? getAllJobs({ limit: 100 })
    : getAllInternships({ limit: 100 })).catch(() => null);
  const data = res?.data;
  const records = isJobs
    ? data?.jobs ?? data?.jobPostings
    : data?.internships ?? data?.internshipPostings;
  const items = Array.isArray(records)
    ? records.filter((item): item is { _id: string; title: string } =>
      typeof item?._id === 'string' && Boolean(item._id.trim()) &&
      typeof item?.title === 'string' && Boolean(item.title.trim()),
    )
    : [];

  const collectionWebPageSchema = generateWebPageSchema({
    path: `/careers/${type}`,
    type: 'CollectionPage',
    name: isJobs
      ? "Job Openings at Charters' Union"
      : "Internship Opportunities at Charters' Union",
    description: isJobs
      ? "Browse all available job positions at Charters' Union"
      : "Explore internship opportunities at Charters' Union",
  });
  const collectionSchema = {
    ...collectionWebPageSchema,
    mainEntity: { '@id': `${SITE_URL}/careers/${type}#listing` },
  };
  delete (collectionSchema as Record<string, unknown>)["@context"];

  const itemListSchema = {
    '@type': 'ItemList',
    '@id': `${SITE_URL}/careers/${type}#listing`,
    name: isJobs
      ? 'Job Openings at Charters’ Union'
      : 'Internship Opportunities at Charters’ Union',
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${SITE_URL}/careers/${type}/${encodeURIComponent(item._id)}`,
      name: item.title,
    })),
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Careers', url: `${SITE_URL}/careers` },
    {
      name: isJobs ? 'Jobs' : 'Internships',
      url: `${SITE_URL}/careers/${type}`,
    },
  ]);

  return combineSchemas(
    websiteReferenceSchema,
    breadcrumbSchema,
    collectionSchema,
    itemListSchema,
  );
}


function ListingIntroduction({ title, children }: { title: string; children: string }) {
  return (
    <header className="mx-[5%] border-b border-gray-200 bg-white px-4 py-3">
      <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
      <p className="mt-1 max-w-prose text-sm text-gray-600">{children}</p>
    </header>
  );
}

async function CareersListingSchema({ type }: { type: 'jobs' | 'internships' }) {
  const listingSchema = await getListingSchema(type);

  return (
    <script
      id={`careers-${type}-listing-schema`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(listingSchema).replace(/</g, '\\u003c') }}
    />
  );
}

export default async function CareersListingPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  if (type !== 'jobs' && type !== 'internships') {
    notFound();
  }

  return (
    <>
      <Suspense fallback={null}>
        <CareersListingSchema type={type} />
      </Suspense>
      <CareersListingClient
        key={type}
        type={type}
        introductions={{
          jobs: (
            <ListingIntroduction title="Job Openings">
              Browse job openings, filter by category or location, and select a role to review its requirements and apply.
            </ListingIntroduction>
          ),
          internships: (
            <ListingIntroduction title="Internship Opportunities">
              Browse internships, filter by category or location, and select a listing to review its duration, requirements, and application details.
            </ListingIntroduction>
          ),
        }}
      />
    </>
  );
}
