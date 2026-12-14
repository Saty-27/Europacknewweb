import { notFound } from 'next/navigation';
import { fetchAPI } from '../../../../lib/api';
import { getMockBlogBySlug } from '../../../../data/allBlogs';
import BlogDetailClient from './BlogDetailClient';
import { Metadata } from 'next';

async function getBlog(slug: string) {
  // Priority 1: Check Mock Data for high-fidelity content (50 SEO blogs)
  const mockBlog = getMockBlogBySlug(slug);
  if (mockBlog) return mockBlog;

  try {
    const res = await fetchAPI(`/blogs/${slug}`, { cache: 'no-store' });
    if (res.success) return res.blog;
    return null;
  } catch (error) {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;

  const blog = await getBlog(slug);
  if (!blog) return { title: 'Blog Not Found | Europack' };

  return {
    title: blog.seo?.metaTitle || `${blog.title} | Europack Blog`,
    description: blog.seo?.metaDescription || blog.subtitle,
    // There was no canonical on any of the 54 posts. Without one, any URL that
    // reaches the same article — a tracking parameter, a trailing slash — is a
    // separate page as far as Google is concerned.
    alternates: { canonical: `https://europackindia.com/blog/${slug}` },
    openGraph: {
      title: blog.title,
      description: blog.subtitle,
      url: `https://europackindia.com/blog/${slug}`,
      type: 'article',
      images: [blog.heroImage]
    }
  };
}

/**
 * Blog posts carried NO structured data at all — not Article, not FAQPage, not
 * BreadcrumbList — across all 54 of them. The FAQ content was already written
 * and already rendering as text on the page; it simply had no markup saying
 * what it was, so none of it could ever appear as a rich result.
 *
 * No datePublished is emitted. createBlog() in data/blogTemplate.ts sets
 * createdAt to `new Date()` at module load, so the "publish date" is whenever
 * the server last started. Publishing that would tell Google the entire blog
 * was written today, every time the site is deployed. An absent date is a gap;
 * a wrong one that moves on every build is a liability. Give the posts real
 * dates in the data and this can be filled in.
 */
function blogSchema(blog: any, slug: string) {
  const url = `https://europackindia.com/blog/${slug}`;
  const nodes: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: blog.title,
      description: blog.seo?.metaDescription || blog.subtitle,
      image: blog.heroImage ? [`https://europackindia.com${blog.heroImage}`] : undefined,
      articleSection: blog.category,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      author: { '@type': 'Organization', name: 'Europack', url: 'https://europackindia.com' },
      publisher: {
        '@type': 'Organization',
        name: 'Europack',
        logo: { '@type': 'ImageObject', url: 'https://europackindia.com/images/logo/EuropackLogo.png' },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://europackindia.com' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://europackindia.com/blog' },
        { '@type': 'ListItem', position: 3, name: blog.title, item: url },
      ],
    },
  ];

  const faqs = blog.seo?.faqs;
  if (Array.isArray(faqs) && faqs.length > 0) {
    nodes.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f: { question: string; answer: string }) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }

  return nodes;
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const blog = await getBlog(slug);

  // An unknown slug is a dead URL, not an article awaiting publication. Return a
  // real 404 so Google drops it instead of indexing a placeholder.
  if (!blog) notFound();

  return (
    <>
      {blogSchema(blog, slug).map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
      <BlogDetailClient blog={blog} />
    </>
  );
}
