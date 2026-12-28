import type { Metadata } from "next";
import BlogDetailPageClient from "./BlogDetailClient";
import { cache } from "react";
import { notFound } from "next/navigation";
import { STATIC_BLOGS, type DisplayBlog } from "@/data/staticBlogs";
import { getApprovedBlogs, getBlogById } from "@/lib/api";
import { isBlogObjectId, slugify, withBlogSlugs } from "@/lib/blog-slugs";
import { buildSiteUrl, generateBlogPostingSchema, generateStandardPageSchemas } from "@/lib/schema";

interface Props {
  params: Promise<{ id: string }>;
}

const SCHEMA_IMAGE = "https://res.cloudinary.com/ducgcl4dg/image/upload/f_jpg,w_1200,h_630,c_fill/v1784609214/Charters-classroom_g8znqy.avif";

const resolveBlog = cache(async (slug: string): Promise<{
  blog: DisplayBlog;
  updatedAt?: string;
}> => {
  if (isBlogObjectId(slug)) notFound();

  const staticBlog = STATIC_BLOGS.find((blog) => slugify(blog.title) === slug);
  let approvedBlogs;
  try {
    approvedBlogs = (await getApprovedBlogs(AbortSignal.timeout(5000))).data ?? [];
  } catch (error) {
    if (staticBlog) return { blog: staticBlog };
    throw error;
  }

  const listedBlog = withBlogSlugs(approvedBlogs).find((blog) => blog.slug === slug);
  if (!listedBlog) {
    if (staticBlog) return { blog: staticBlog };
    notFound();
  }

  const fullBlog = listedBlog.content
    ? listedBlog
    : (await getBlogById(listedBlog._id, AbortSignal.timeout(5000))).data;
  if (!fullBlog?.content) throw new Error("Blog content is temporarily unavailable");

  return {
    blog: { ...fullBlog, releasedAt: fullBlog.releasedAt || fullBlog.createdAt },
    updatedAt: fullBlog.updatedAt,
  };
});

function describeBlog(blog: DisplayBlog | null): string {
  return blog ? blog.content.substring(0, 155).replace(/[\r\n\t]+/g, " ").trim() + "..." : "Read the latest insights and updates from Charters' Union.";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { blog } = await resolveBlog(id);

  const pageTitle = blog ? `${blog.title} | Blog` : "Blog Article";
  const socialTitle = blog ? `${blog.title} - Charters' Union Blog` : "Blog Article - Charters' Union Blog";
  const description = describeBlog(blog);
  const canonicalUrl = buildSiteUrl(`/blogs/${id}`);

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: socialTitle,
      description,
      type: "article",
      url: canonicalUrl,
      siteName: "Charters' Union",
      images: [
        {
          url: SCHEMA_IMAGE,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [SCHEMA_IMAGE],
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { id } = await params;
  const { blog, updatedAt } = await resolveBlog(id);
  const path = `/blogs/${id}`;
  const url = buildSiteUrl(path);
  const description = describeBlog(blog);

  const blogSchema = blog.releasedAt
    ? generateBlogPostingSchema({
      title: blog.title,
      description,
      url,
      image: SCHEMA_IMAGE,
      datePublished: blog.releasedAt,
      dateModified: updatedAt || blog.releasedAt,
      author: blog.author,
    })
    : null;

  const consolidatedSchema = generateStandardPageSchemas({
    path,
    name: `${blog.title} - Charters' Union Blog`,
    description,
    breadcrumbItems: [
      { name: "Home", url: buildSiteUrl("/") },
      { name: "Blogs", url: buildSiteUrl("/blogs") },
      { name: blog.title, url },
    ],
    additionalSchemas: blogSchema ? [blogSchema] : [],
  });

  return (
    <>
      {/* Consolidated Page Schema */}
      <script
        id={`blog-page-schema-${id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(consolidatedSchema).replace(/</g, "\\u003c") }}
      />

      <BlogDetailPageClient initialBlog={blog} />
    </>
  );
}
