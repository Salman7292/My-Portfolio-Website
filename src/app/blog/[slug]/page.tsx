import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Tag } from "@/components/ui/Tag";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { BlogCard } from "@/components/blog/BlogCard";
import { SITE_CONFIG } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

function slugifyHeading(children: React.ReactNode): string {
  const text = typeof children === "string" ? children : String(children);
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const mdxComponents = {
  h2: ({ children }: { children?: React.ReactNode }) => (
    <h2 id={slugifyHeading(children)} className="scroll-mt-24">
      {children}
    </h2>
  ),
  h3: ({ children }: { children?: React.ReactNode }) => (
    <h3 id={slugifyHeading(children)} className="scroll-mt-24">
      {children}
    </h3>
  ),
};

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return buildMetadata({ title: "Article Not Found" });

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const allPosts = getAllBlogPosts();
  const related = allPosts
    .filter(
      (p) =>
        p.slug !== post.slug &&
        p.tags.some((t) => post.tags.includes(t))
    )
    .slice(0, 3);

  const shareUrl = encodeURIComponent(`${SITE_CONFIG.siteUrl}/blog/${post.slug}`);
  const shareTitle = encodeURIComponent(post.title);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-dark sm:p-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-teal" />
                <time dateTime={post.date}>{post.date}</time>
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-teal" />
                <span>{post.readingTime}</span>
              </span>
            </div>

            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              {post.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </header>

          <div className="prose prose-slate mt-8 max-w-none rounded-2xl border border-slate-200 bg-white p-6 dark:prose-invert dark:border-slate-800 dark:bg-surface-dark sm:p-8">
            <MDXRemote source={post.content} components={mdxComponents} />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-surface-dark">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Research Notes</span>
            </Link>

            <div className="flex items-center gap-3 text-xs font-medium">
              <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <Share2 className="h-3.5 w-3.5" />
                Share:
              </span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal hover:underline"
              >
                LinkedIn
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal hover:underline"
              >
                X / Twitter
              </a>
            </div>
          </div>
        </article>

        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <TableOfContents headings={post.headings} />
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            Related Research Notes
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
