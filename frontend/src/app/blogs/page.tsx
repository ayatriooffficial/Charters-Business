import type { Metadata } from "next";
import { getApprovedBlogs } from "@/lib/api";
import { withBlogSlugs } from "@/lib/blog-slugs";
import { buildSiteUrl, generateStandardPageSchemas } from "@/lib/schema";
import BlogsClient from "./BlogsClient";

const title = "Blogs";
const socialTitle = "Blogs - Charters' Union";
const description =
  "Read career insights, accounting and marketing guides, placement trends, and industry updates from Charters' Union.";
const canonical = "https://chartersunion.com/blogs";
const socialImage =
  "https://res.cloudinary.com/ducgcl4dg/image/upload/f_jpg,w_1200,h_630,c_fill/v1784609214/Charters-classroom_g8znqy.avif";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title: socialTitle,
    description,
    url: canonical,
    type: "website",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description,
    images: [socialImage],
  },
};

export interface BlogCardData {
  _id: string;
  slug: string;
  title: string;
  author: string;
  readTime: string;
  category: string;
  content?: string;
  releasedAt?: string;
  description?: string;
}

async function fetchAllBlogs(): Promise<BlogCardData[]> {
  try {
    const response = await getApprovedBlogs();
    if (response && response.success && Array.isArray(response.data)) {
      return withBlogSlugs(response.data);
    }
    return [];
  } catch (error) {
    console.error("Failed to fetch blogs:", error);
    return [];
  }
}

export default async function BlogsPage() {
  const blogs = await fetchAllBlogs();
  const blogListSchema = generateStandardPageSchemas({
    path: "/blogs",
    name: socialTitle,
    description,
    type: "CollectionPage",
    breadcrumbItems: [
      { name: "Home", url: buildSiteUrl("/") },
      { name: "Blogs", url: canonical },
    ],
    additionalSchemas:
      blogs.length > 0
        ? [
            {
              "@type": "ItemList",
              "@id": `${canonical}#blog-list`,
              name: "Blogs & Insights",
              itemListOrder: "https://schema.org/ItemListUnordered",
              numberOfItems: blogs.length,
              itemListElement: blogs.map((blog, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: buildSiteUrl(`/blogs/${blog.slug}`),
                name: blog.title,
              })),
            },
          ]
        : [],
  });

  return (
    <>
      <script
        id="blogs-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogListSchema).replace(/</g, "\\u003c"),
        }}
      />
      <BlogsClient initialBlogs={blogs} />
    </>
  );
}
