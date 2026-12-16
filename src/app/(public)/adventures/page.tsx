import Link from 'next/link';
import { Mountain, Clock, MapPin, ArrowRight } from 'lucide-react';
import { getPublishedAdventures } from '@/services/cmsData';
import { SectionHeader } from '@/components/shared/SectionHeader';

export const dynamic = 'force-dynamic';

export default async function AdventuresPage() {
  const adventures = await getPublishedAdventures();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <SectionHeader
        eyebrow="Adventures"
        title="Treks, Road Trips & Outdoor Stories"
        subtitle="Vertical rock-cut forts, Sahyadri jungle trails, bike rides, and high-altitude horizons."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {adventures.map((adv: any) => (
          <Link
            key={adv.slug}
            href={`/adventures/${adv.slug}`}
            className="theme-card flex flex-col overflow-hidden group"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-theme-surface-2">
              <img
                src={adv.coverImageUrl || '/images/harihar-fort-1.jpg'}
                alt={adv.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between font-mono text-[11px] text-theme-primary">
                <span className="inline-flex items-center gap-1">
                  <Mountain className="h-3.5 w-3.5" />
                  {adv.activityType}
                </span>
                <span className="rounded border border-theme-border px-2 py-0.5 text-[10px] text-theme-muted">
                  {adv.difficulty}
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-theme-text group-hover:text-theme-primary transition">
                {adv.title}
              </h3>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-theme-muted">{adv.summary}</p>
              <div className="mt-4 flex items-center justify-between border-t border-theme-border pt-3 text-xs text-theme-muted">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-theme-primary" />
                  {adv.location}
                </span>
                {adv.duration && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {adv.duration}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Timeline */}
      <div className="theme-card p-6 sm:p-8 space-y-6">
        <h3 className="font-display text-xl font-bold text-theme-text">Adventure Timeline</h3>
        <div className="space-y-6 border-l-2 border-theme-border pl-6">
          {adventures.map((adv: any) => (
            <div key={`tl-${adv.slug}`} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-theme-primary" />
              <span className="font-mono text-xs text-theme-primary">
                {adv.date || '2024'} · {adv.activityType}
              </span>
              <h4 className="mt-0.5 font-display text-base font-bold text-theme-text">
                {adv.title}
              </h4>
              <p className="mt-1 text-xs text-theme-muted">{adv.summary}</p>
              <Link
                href={`/adventures/${adv.slug}`}
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-theme-primary hover:underline"
              >
                <span>Read Story</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
