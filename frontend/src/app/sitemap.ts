import { MetadataRoute } from "next";

import { getApprovedBlogs } from "@/lib/api";
import { buildSiteUrl } from "@/lib/schema";
import { getAllProgrammeSlugs } from "@/lib/server/programmes";
import { API_BASE_URL } from "@/lib/server/api";

export const dynamic = "force-dynamic";

const STATIC_ROUTES = [
  { path: "", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/blogs", changeFrequency: "weekly" as const, priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/careers", changeFrequency: "daily" as const, priority: 0.8 },
  { path: "/careers/jobs", changeFrequency: "daily" as const, priority: 0.7 },
  { path: "/careers/internships", changeFrequency: "daily" as const, priority: 0.7 },
  { path: "/career-path", changeFrequency: "weekly" as const, priority: 0.8 },
  { path: "/community", changeFrequency: "weekly" as const, priority: 0.7 },
  { path: "/faculties", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/student-life", changeFrequency: "weekly" as const, priority: 0.7 },
  { path: "/privacy-policy", changeFrequency: "yearly" as const, priority: 0.2 },
  { path: "/terms-and-conditions", changeFrequency: "yearly" as const, priority: 0.2 },
] as const;

function getLastModified(...dates: (string | undefined)[]): string | undefined {
  const date = dates.find((value) => typeof value === "string" && Number.isFinite(Date.parse(value)));
  return date ? new Date(date).toISOString() : undefined;
}

async function getBlogEntries(): Promise<MetadataRoute.Sitemap> {
  try {
    const { data } = await getApprovedBlogs(AbortSignal.timeout(5000));
    return (data ?? [])
      .filter((blog) => typeof blog?._id === "string" && blog._id.trim())
      .map((blog) => ({
        url: buildSiteUrl(`/blogs/${encodeURIComponent(blog._id)}`),
        lastModified: getLastModified(blog.updatedAt, blog.releasedAt),
      }));
  } catch {
    // Keep serving the sitemap when the blog API is unavailable.
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogEntries = getBlogEntries();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: buildSiteUrl(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const programmeEntries: MetadataRoute.Sitemap = getAllProgrammeSlugs().map(
    (slug) => ({
      url: buildSiteUrl(`/${slug.replace(/&/g, "%26")}`),
      changeFrequency: "weekly",
      priority: 0.9,
    }),
  );

  let jobEntries: MetadataRoute.Sitemap = [];
  try {
    const res = await fetch(`${API_BASE_URL}/careers?type=job&status=active`, {
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) {
      const jobs = await res.json();
      jobEntries = (Array.isArray(jobs) ? jobs : [])
        .filter((job: { _id?: string }) => typeof job?._id === "string")
        .map((job: { _id: string; updatedAt?: string }) => ({
          url: buildSiteUrl(`/careers/jobs/${job._id}`),
          lastModified: getLastModified(job.updatedAt),
          changeFrequency: "daily" as const,
          priority: 0.7,
        }));
    }
  } catch {
    // Backend unreachable — skip job entries
  }

  let internshipEntries: MetadataRoute.Sitemap = [];
  try {
    const res = await fetch(
      `${API_BASE_URL}/careers?type=internship&status=active`,
      { signal: AbortSignal.timeout(5000) },
    );
    if (res.ok) {
      const internships = await res.json();
      internshipEntries = (Array.isArray(internships) ? internships : [])
        .filter((internship: { _id?: string }) => typeof internship?._id === "string")
        .map((internship: { _id: string; updatedAt?: string }) => ({
          url: buildSiteUrl(`/careers/internships/${internship._id}`),
          lastModified: getLastModified(internship.updatedAt),
          changeFrequency: "daily" as const,
          priority: 0.7,
        }));
    }
  } catch {
    // Backend unreachable — skip internship entries
  }

  return [
    ...staticEntries,
    ...programmeEntries,
    ...(await blogEntries),
    ...jobEntries,
    ...internshipEntries,
  ];
}
