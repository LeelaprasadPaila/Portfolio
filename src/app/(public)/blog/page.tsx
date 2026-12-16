import Link from 'next/link';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';
import { getPublishedBlogs } from '@/services/cmsData';
import { SectionHeader } from '@/components/shared/SectionHeader';

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  const posts = await getPublishedBlogs();
  const featured = posts.filter((p: any) => p.featured);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <SectionHeader
        eyebrow="Blog & Stories"
        title="Writing on AI, Systems & Life Outdoors"
        subtitle="Technical deep-dives, architecture notes, and dispatches from mountain trails."
      />

      {featured.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2">
          {featured.slice(0, 2).map((post: any) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="theme-card flex flex-col overflow-hidden group"
            >
              {post.coverImageUrl && (
                <div className="aspect-[16/9] w-full overflow-hidden bg-theme-surface-2">
                  <img
                    src={post.coverImageUrl}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between font-mono text-xs text-theme-primary">
                  <span>Featured · {post.category}</span>
                  <span className="inline-flex items-center gap-1 text-theme-muted">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readingTimeMinutes || 5} min read
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-theme-text group-hover:text-theme-primary transition">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-theme-muted">{post.excerpt}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(post.tags || []).map((tag: string) => (
                    <span
                      key={tag}
                      className="rounded border border-theme-border px-2 py-0.5 font-mono text-[10px] text-theme-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((post: any) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="theme-card flex flex-col p-6 group"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-theme-primary">
              <span className="inline-flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5" />
                {post.category}
              </span>
              <span className="text-theme-muted">{post.readingTimeMinutes || 5} min</span>
            </div>
            <h3 className="mt-2.5 font-display text-lg font-bold text-theme-text group-hover:text-theme-primary transition">
              {post.title}
            </h3>
            <p className="mt-2 flex-1 text-xs leading-relaxed text-theme-muted">{post.excerpt}</p>
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-theme-primary">
              <span>Read Article</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
