import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock, MapPin, Mountain } from 'lucide-react';
import { getAdventureBySlug } from '@/services/cmsData';

export const dynamic = 'force-dynamic';

export default async function AdventureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const adv: any = await getAdventureBySlug(slug);
  if (!adv) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <Link
        href="/adventures"
        className="inline-flex items-center gap-2 text-sm font-medium text-theme-muted hover:text-theme-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Adventures</span>
      </Link>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-theme-primary">
          <span className="inline-flex items-center gap-1">
            <Mountain className="h-3.5 w-3.5" />
            {adv.activityType} · {adv.difficulty}
          </span>
          <span className="inline-flex items-center gap-1 text-theme-muted">
            <MapPin className="h-3.5 w-3.5" />
            {adv.location}
          </span>
          {adv.duration && (
            <span className="inline-flex items-center gap-1 text-theme-muted">
              <Clock className="h-3.5 w-3.5" />
              {adv.duration}
            </span>
          )}
        </div>
        <h1 className="font-display text-3xl font-bold text-theme-text sm:text-5xl">
          {adv.title}
        </h1>
        <p className="text-lg text-theme-muted">{adv.summary}</p>
      </div>

      {adv.coverImageUrl && (
        <div className="theme-card overflow-hidden">
          <img
            src={adv.coverImageUrl}
            alt={adv.title}
            className="max-h-[460px] w-full object-cover"
          />
        </div>
      )}

      <div className="theme-card p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-xl font-bold text-theme-text">Adventure Story</h2>
        <p className="whitespace-pre-line text-sm leading-7 text-theme-muted">
          {adv.story || adv.summary}
        </p>
      </div>
    </div>
  );
}
