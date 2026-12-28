import { MetadataRoute } from "next";

import { getApprovedBlogs } from "@/lib/api";
import { withBlogSlugs } from "@/lib/blog-slugs";
import { buildSiteUrl } from "@/lib/schema";
import { getAllProgrammeSlugs } from "@/lib/server/programmes";
import { ADMIN_API_BASE } from "@/lib/server/api";

export const dynamic = "force-dynamic";

const SITEMAP_FETCH_TIMEOUT_MS = 10000;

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
    const { data } = await getApprovedBlogs(AbortSignal.timeout(SITEMAP_FETCH_TIMEOUT_MS));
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
  const endpoint = type === "job" ? "jobs" : "internships";
  const results: MetadataRoute.Sitemap = [];

  try {
    let page = 1;
    let pages = 1;

    do {
      const res = await fetch(`${ADMIN_API_BASE}/${endpoint}?page=${page}&limit=100`, {
        cache: "no-store",
        signal: AbortSignal.timeout(SITEMAP_FETCH_TIMEOUT_MS),
      });
      if (!res.ok) return results;

      const json = await res.json();
      const data = json?.data;
      const records =
        type === "job"
          ? data?.jobs ?? data?.jobPostings
          : data?.internships ?? data?.internshipPostings;

      if (Array.isArray(records)) {
        for (const entry of records) {
          if (typeof entry?._id === "string" && entry._id.trim()) {
            results.push({
              url: buildSiteUrl(`/careers/${endpoint}/${encodeURIComponent(entry._id)}`),
              lastModified: getLastModified(entry.updatedAt, entry.createdAt),
              changeFrequency: "daily",
              priority: 0.7,
            });
          }
        }
      }

      const totalPages = Number(data?.pagination?.pages);
      pages = Number.isFinite(totalPages) && totalPages > 0 ? totalPages : 1;
      page += 1;
    } while (page <= pages);

    return results;
  } catch {
    // Keep serving the sitemap when this careers request fails.
    return results;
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
