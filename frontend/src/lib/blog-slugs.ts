export function slugify(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const legacyBlogTitles = {
  "6b0d8729bcd37dbbef3d418f": "Corporate Interview Preparation: 7 AI Prompts & Communication Rules for Freshers",
  "6b0d8729bcd37dbbef3d418e": "How Paid Corporate Internships Help Fresh Graduates Improve Early Careers [Data Report]",
  "6b0d8728bcd37dbbef3d418d": "BBA vs PGP in Business Management: How to Land MNC Roles Without an MBA",
  "6b0d8727bcd37dbbef3d418c": "AI in Digital Marketing: How Freshers Can Master Agentic AI & Meta Ads",
};

export const legacyBlogSlugs = new Map(
  Object.entries(legacyBlogTitles).map(([id, title]) => [id, slugify(title)]),
);

export const isBlogObjectId = (value: string) => /^[a-f0-9]{24}$/i.test(value);

export function withBlogSlugs<T extends { _id: string; title: string }>(blogs: readonly T[]) {
  const byId = new Map(blogs.filter((blog) => blog._id).map((blog) => [blog._id, blog]));
  // Keep the deployed redirect destinations assigned to their original posts.
  const reserved = new Map(Array.from(legacyBlogSlugs, ([id, slug]) => [slug, id]));
  const bases = new Map(Array.from(byId, ([id, blog]) => [id, slugify(blog.title)]));
  const unavailable = new Set([...reserved.keys(), ...bases.values()]);
  const slugs = new Map<string, string>();

  for (const id of Array.from(byId.keys()).sort()) {
    const base = bases.get(id)!;
    if (base && !isBlogObjectId(base) && !reserved.has(base)) {
      reserved.set(base, id);
    }

    if (reserved.get(base) === id) {
      slugs.set(id, base);
      continue;
    }

    const prefix = `${base || "article"}-${slugify(id.slice(-8)) || "post"}`;
    let slug = prefix;
    for (let suffix = 2; unavailable.has(slug); suffix += 1) {
      slug = `${prefix}-${suffix}`;
    }
    unavailable.add(slug);
    slugs.set(id, slug);
  }

  return Array.from(byId, ([id, blog]) => ({ ...blog, slug: slugs.get(id)! }));
}
