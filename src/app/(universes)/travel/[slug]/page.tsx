import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { getHomeData, getTravelBySlug } from '@/services/cmsData';
import { TravelHeader } from '@/components/experiences/travel/navigation/TravelHeader';
import { TravelFooter } from '@/components/experiences/travel/navigation/TravelFooter';

export const dynamic = 'force-dynamic';

export default async function TravelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [dest, homeData] = await Promise.all([getTravelBySlug(slug), getHomeData()]);
  if (!dest) notFound();

  return (
    <div
      data-theme="dark-gradients"
      data-mode="dark"
      className="min-h-screen bg-[#080B1A] text-white"
      style={{ fontFamily: 'var(--font-plus-jakarta), sans-serif' }}
    >
      <TravelHeader ownerName={homeData.home.fullName} />

      <div className="relative h-[55vh] min-h-[360px] overflow-hidden">
        <img
          src={dest.coverImageUrl || '/images/araku-valley-1.jpg'}
          alt={dest.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080B1A] via-[#080B1A]/40 to-black/50" />
        <div className="absolute bottom-8 inset-x-0 mx-auto max-w-4xl px-5 sm:px-8 space-y-3">
          <Link
            href="/travel"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#FF6B4A] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Travel Atlas</span>
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-200">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#FF6B4A]" />
              {dest.city}, {dest.country}
            </span>
            {dest.visitDate && (
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-[#FF6B4A]" />
                {dest.visitDate}
              </span>
            )}
          </div>
          <h1
            className="text-4xl font-semibold italic text-white sm:text-6xl"
            style={{ fontFamily: 'var(--font-cormorant), serif' }}
          >
            {dest.title}
          </h1>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 space-y-8">
        <p className="text-lg leading-relaxed text-zinc-200">{dest.summary}</p>
        <div className="rounded-3xl border border-white/10 bg-[#1E113A]/35 p-6 sm:p-8 space-y-4">
          <h2
            className="text-2xl font-semibold italic text-white"
            style={{ fontFamily: 'var(--font-cormorant), serif' }}
          >
            Travel Journal
          </h2>
          <p className="whitespace-pre-line text-sm leading-7 text-zinc-300">
            {dest.journal || dest.summary}
          </p>
          {dest.highlights && dest.highlights.length > 0 && (
            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
              {dest.highlights.map((h: string) => (
                <span
                  key={h}
                  className="rounded-full border border-[#FF6B4A]/35 bg-[#FF6B4A]/10 px-3 py-1 text-xs text-orange-200"
                >
                  {h}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      <TravelFooter ownerName={homeData.home.fullName} />
    </div>
  );
}
