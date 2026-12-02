import type { Metadata } from "next";
import { getApprovedBlogs } from "@/lib/api";
import { withBlogSlugs } from "@/lib/blog-slugs";
import BlogsClient from "./BlogsClient";

const title = "Career and Business Blog";
const description =
  "Explore career advice and education guides on accounting, digital marketing and business management, plus insights on preparing for jobs and internships.";
const canonical = "https://chartersunion.com/blogs";
const socialTitle = `${title} - Charters' Union`;
const socialImage =
  "https://res.cloudinary.com/ducgcl4dg/image/upload/f_jpg,w_1200,h_630,c_fill/v1768578300/background_bvoits.webp";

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

  return <BlogsClient initialBlogs={blogs} />;
}
