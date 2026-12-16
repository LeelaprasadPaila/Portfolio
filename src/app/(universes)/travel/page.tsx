import Link from 'next/link';
import { MapPin, Calendar, ArrowRight, Mountain } from 'lucide-react';
import { getHomeData, getPublishedAdventures, getPublishedTravel } from '@/services/cmsData';
import { TravelHeader } from '@/components/experiences/travel/navigation/TravelHeader';
import { TravelFooter } from '@/components/experiences/travel/navigation/TravelFooter';
import { WorldMapInteractive } from '@/components/travel/WorldMapInteractive';

export const dynamic = 'force-dynamic';

export default async function TravelUniversePage() {
  const [homeData, destinations, adventures] = await Promise.all([
    getHomeData(),
    getPublishedTravel(),
    getPublishedAdventures(),
  ]);
  const { home, gallery } = homeData;
  const heroDest = destinations[0];

  return (
    <div
      data-theme="dark-gradients"
      data-mode="dark"
      className="min-h-screen bg-[#080B1A] text-white"
      style={{ fontFamily: 'var(--font-plus-jakarta), sans-serif' }}
    >
      <TravelHeader ownerName={home.fullName} />

      {/* Full-Screen Cinematic Travel Hero */}
      <section className="relative flex min-h-[85vh] items-end overflow-hidden pb-16 pt-28">
        <img
          src={heroDest?.coverImageUrl || '/images/harihar-fort-1.jpg'}
          alt={heroDest?.title || 'Travel Horizon'}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080B1A] via-[#1E113A]/60 to-black/45" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B4A]/35 to-[#D946EF]/35 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-orange-200 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5" />
            Explore Beyond Boundaries
          </span>
          <h1
            className="max-w-3xl text-5xl font-semibold italic leading-[0.98] text-white sm:text-7xl"
            style={{ fontFamily: 'var(--font-cormorant), serif' }}
          >
            Stories from Mountain Passes &amp; Coastal Roads
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-base">
            Every coordinate holds a journal, a trail, and a frame captured along the way.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#atlas"
              className="rounded-full bg-gradient-to-r from-[#FF6B4A] via-[#FF4D6D] to-[#D946EF] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white"
            >
              Open Interactive Atlas
            </a>
            <Link
              href="/adventures"
              className="rounded-full border border-white/25 bg-black/35 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md hover:bg-white/10"
            >
              View Adventures
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive World Atlas */}
      <section id="atlas" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 space-y-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF6B4A]">
            Interactive Atlas
          </span>
          <h2
            className="mt-1 text-4xl font-semibold italic text-white"
            style={{ fontFamily: 'var(--font-cormorant), serif' }}
          >
            Places Explored
          </h2>
        </div>
        <WorldMapInteractive destinations={destinations} />
      </section>

      {/* Destinations Grid */}
      <section id="destinations" className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 space-y-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest: any) => (
            <Link
              key={dest.slug}
              href={`/travel/${dest.slug}`}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#1E113A]/40"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={dest.coverImageUrl || '/images/araku-valley-1.jpg'}
                  alt={dest.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#FF6B4A]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {dest.city}, {dest.country}
                  </span>
                  {dest.visitDate && (
                    <span className="inline-flex items-center gap-1 text-zinc-400">
                      <Calendar className="h-3 w-3" />
                      {dest.visitDate}
                    </span>
                  )}
                </div>
                <h3
                  className="text-2xl font-semibold italic text-white group-hover:text-[#FF6B4A] transition"
                  style={{ fontFamily: 'var(--font-cormorant), serif' }}
                >
                  {dest.title}
                </h3>
                <p className="text-xs leading-relaxed text-zinc-300">{dest.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Horizontal Photography Strip + Adventures */}
      <section className="border-t border-white/10 bg-[#120A24] py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              className="text-4xl font-semibold italic text-white"
              style={{ fontFamily: 'var(--font-cormorant), serif' }}
            >
              Field Photography &amp; Adventures
            </h2>
            <Link href="/gallery" className="text-xs font-semibold uppercase tracking-widest text-[#FF6B4A] hover:underline">
              Full Gallery →
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
            {gallery.map((img: any) => (
              <Link
                key={img.title + img.imageUrl}
                href="/gallery"
                className="snap-start shrink-0 w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#080B1A]"
              >
                <img
                  src={img.imageUrl}
                  alt={img.title}
                  className="h-72 w-full object-cover hover:scale-105 transition duration-500"
                />
                <div className="p-3">
                  <p className="text-xs font-semibold text-white truncate">{img.title}</p>
                  <p className="text-[11px] text-[#FF6B4A] truncate">{img.location || img.category}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {adventures.slice(0, 3).map((adv: any) => (
              <Link
                key={adv.slug}
                href={`/adventures/${adv.slug}`}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080B1A]/70 p-4 hover:border-[#FF6B4A]/50 transition"
              >
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#FF6B4A]">
                    <Mountain className="h-3.5 w-3.5" />
                    {adv.activityType}
                  </span>
                  <p className="text-sm font-bold text-white">{adv.title}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#FF6B4A]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TravelFooter ownerName={home.fullName} />
    </div>
  );
}
