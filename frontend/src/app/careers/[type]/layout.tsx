import { Metadata } from 'next';
import { notFound } from 'next/navigation';

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ type: string }>;
};

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { type } = await params;

  if (type !== 'jobs' && type !== 'internships') {
    return {};
  }

  const isJobs = type === 'jobs';

  const metadataConfig = {
    jobs: {
      title: "Jobs & Full-Time Opportunities",
      socialTitle: "Jobs at Charters' Union - Full-Time Career Opportunities",
      description: "Explore exciting full-time job openings at Charters' Union and build your career in a dynamic educational environment.",
      canonical: 'https://chartersunion.com/careers/jobs',
    },
    internships: {
      title: "Paid Internships",
      socialTitle: "Internships at Charters' Union - Start Your Career Journey",
      description: "Launch your career with paid internships at Charters' Union and gain real-world industry experience.",
      canonical: 'https://chartersunion.com/careers/internships',
    },
  };

  const content = isJobs ? metadataConfig.jobs : metadataConfig.internships;

  const ogImage =
    "https://res.cloudinary.com/ducgcl4dg/image/upload/f_jpg,w_1200,h_630,c_fill/v1784840455/chartersUnion-students-placement_ssvghc.avif";

  return {
    title: content.title,
    description: content.description,
    keywords: isJobs
      ? [
        "jobs at Charters Union",
        "full-time careers Kolkata",
        "education job openings",
        "career opportunities Charters Union",
        "apply for jobs Charters Union",
      ]
      : [
        "paid internships",
        "internship Kolkata",
        "Charters Union internships",
        "student internship opportunities",
        "apply for internship Charters Union",
      ],
    alternates: {
      canonical: content.canonical,
    },
    openGraph: {
      title: content.socialTitle,
      description: content.description,
      url: content.canonical,
      siteName: "Charters' Union",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${isJobs ? 'Jobs' : 'Internships'} at Charters' Union`,
        },
      ],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: content.socialTitle,
      description: content.description,
      images: [ogImage],
    },
  };
}

export default async function CareersTypeLayout({ children, params }: LayoutProps) {
  const { type } = await params;
  if (type !== 'jobs' && type !== 'internships') {
    notFound();
  }
  return children;
}
