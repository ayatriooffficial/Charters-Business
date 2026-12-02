import { MetadataRoute } from "next";

import { getApprovedBlogs } from "@/lib/api";
import { withBlogSlugs } from "@/lib/blog-slugs";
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
    return withBlogSlugs(data ?? []).map((blog) => ({
      url: buildSiteUrl(`/blogs/${blog.slug}`),
      lastModified: getLastModified(blog.updatedAt, blog.releasedAt, blog.createdAt),
    }));
  } catch {
    // Keep serving the sitemap when the blog API is unavailable.
    return [];
  }
}

async function getCareerEntries(type: "job" | "internship"): Promise<MetadataRoute.Sitemap> {
  try {
    const res = await fetch(`${API_BASE_URL}/careers?type=${type}&status=active`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];

    const entries = await res.json();
    return (Array.isArray(entries) ? entries : [])
      .filter((entry: { _id?: string }) => typeof entry?._id === "string")
      .map((entry: { _id: string; updatedAt?: string }) => ({
        url: buildSiteUrl(`/careers/${type}s/${entry._id}`),
        lastModified: getLastModified(entry.updatedAt),
        changeFrequency: "daily" as const,
        priority: 0.7,
      }));
  } catch {
    // Keep serving the sitemap when this careers request fails.
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: buildSiteUrl(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const programmeEntries: MetadataRoute.Sitemap = getAllProgrammeSlugs().map(
    (slug) => ({
      url: buildSiteUrl(`/${slug}`),
      changeFrequency: "weekly",
      priority: 0.9,
    }),
  );

  const [blogEntries, jobEntries, internshipEntries] = await Promise.all([
    getBlogEntries(),
    getCareerEntries("job"),
    getCareerEntries("internship"),
  ]);

  return [
    ...staticEntries,
    ...programmeEntries,
    ...blogEntries,
    ...jobEntries,
    ...internshipEntries,
  ];
}
