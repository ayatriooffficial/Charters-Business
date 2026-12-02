import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getApprovedBlogs } from '@/lib/api';
import { isBlogObjectId, withBlogSlugs } from '@/lib/blog-slugs';

export default async function proxy(request: NextRequest) {
  const blogId = request.nextUrl.pathname.match(/^\/blogs\/([^/]+)\/?$/)?.[1];
  if (blogId && isBlogObjectId(blogId)) {
    try {
      const { data } = await getApprovedBlogs(AbortSignal.timeout(5000));
      const blog = withBlogSlugs(data ?? []).find(({ _id }) => _id === blogId.toLowerCase());
      if (!blog) return new NextResponse('Blog not found', { status: 404 });

      const destination = request.nextUrl.clone();
      destination.pathname = `/blogs/${blog.slug}`;
      return NextResponse.redirect(destination, 301);
    } catch {
      return new NextResponse('Blog temporarily unavailable', { status: 503 });
    }
  }

  const authToken = request.cookies.get('authToken');
  const isAuthPage = request.nextUrl.pathname.startsWith('/login') || request.nextUrl.pathname.startsWith('/signup');

  // If user is authenticated and tries to access login/signup, redirect to dashboard
  if (authToken && isAuthPage) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

// Only run middleware on auth pages optionally, or just specific paths
export const config = {
  matcher: ['/login', '/signup', '/blogs/:id'],
};
