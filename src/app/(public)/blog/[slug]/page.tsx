import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { getBlogBySlug, getPublishedBlogs } from '@/services/cmsData';

export const dynamic = 'force-dynamic';

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts]: [any, any[]] = await Promise.all([
    getBlogBySlug(slug),
    getPublishedBlogs(),
  ]);
  if (!post) notFound();

  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-medium text-theme-muted hover:text-theme-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Blog</span>
      </Link>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-theme-primary">
          <span>{post.category}</span>
          <span className="inline-flex items-center gap-1 text-theme-muted">
            <Clock className="h-3.5 w-3.5" />
            {post.readingTimeMinutes || 5} min read
          </span>
          {post.publishedAt && (
            <span className="inline-flex items-center gap-1 text-theme-muted">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(post.publishedAt).toLocaleDateString()}
            </span>
          )}
        </div>
        <h1 className="font-display text-3xl font-bold text-theme-text sm:text-5xl">
          {post.title}
        </h1>
        <p className="text-lg text-theme-muted">{post.excerpt}</p>
      </header>

      {post.coverImageUrl && (
        <div className="theme-card overflow-hidden">
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="max-h-[420px] w-full object-cover"
          />
        </div>
      )}

      <div className="theme-card p-6 sm:p-8 space-y-4">
        <div className="whitespace-pre-line text-sm leading-7 text-theme-text/90">
          {post.content}
        </div>
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 border-t border-theme-border pt-4">
            {post.tags.map((tag: string) => (
              <span
                key={tag}
                className="rounded-lg border border-theme-border bg-theme-surface-2 px-3 py-1 font-mono text-xs text-theme-muted"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {related.length > 0 && (
        <section className="space-y-4 pt-4">
          <h2 className="font-display text-xl font-bold text-theme-text">Related Articles</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/blog/${r.slug}`} className="theme-card p-5 group">
                <span className="font-mono text-[11px] text-theme-primary">{r.category}</span>
                <h3 className="mt-1 font-display text-base font-bold text-theme-text group-hover:text-theme-primary">
                  {r.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-theme-muted">{r.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
