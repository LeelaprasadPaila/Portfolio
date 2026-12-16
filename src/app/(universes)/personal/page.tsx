import Link from 'next/link';
import { Heart, Mountain, Sparkles, CheckCircle2, ArrowRight, Camera } from 'lucide-react';
import { getAboutData, getHomeData, getPublishedBlogs } from '@/services/cmsData';
import { PersonalHeader } from '@/components/experiences/personal/navigation/PersonalHeader';
import { PersonalFooter } from '@/components/experiences/personal/navigation/PersonalFooter';

export const dynamic = 'force-dynamic';

const FAVORITE_THINGS = [
  'Dawn mountain ridge treks above the clouds',
  'Long coastal motorcycle rides with a camera',
  'Filter coffee in misty Eastern Ghats towns',
  'Late-night creative coding & AI tinkering',
];

const BUCKET_LIST = [
  { item: 'Harihar Fort Vertical Rock Climb', done: true },
  { item: 'Spiti Valley High-Altitude Ride', done: false },
  { item: 'Himalayan Winter Basecamp Trek', done: false },
  { item: 'Build 50+ AI & Full-Stack Creations', done: true },
];

export default async function PersonalUniversePage() {
  const [data, about, personalBlogs] = await Promise.all([
    getHomeData(),
    getAboutData(),
    getPublishedBlogs('personal'),
  ]);
  const { home, travel, adventures, gallery, achievements, socials } = data;
  const blogs = personalBlogs.slice(0, 3);

  return (
    <div
      className="min-h-screen bg-[#1A0B2E] text-[#FFF8F0]"
      style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }}
    >
      <PersonalHeader ownerName={home.fullName} />

      {/* Expressive Parallax-Inspired Personal Hero */}
      <section className="relative overflow-hidden px-5 pb-20 pt-10 sm:px-8 lg:pt-16">
        <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-[#FF3E9D]/25 blur-[120px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#FF7A45]/25 blur-[120px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF3E9D]/25 to-[#FF7A45]/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FF7A45]">
              <Sparkles className="h-3.5 w-3.5" />
              Personal Diary · {home.location}
            </span>

            <h1
              className="text-4xl font-bold leading-[1.04] tracking-tight text-[#FFF8F0] sm:text-6xl"
              style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
            >
              Living with{' '}
              <span
                className="italic font-normal text-[#FF3E9D]"
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                curiosity,
              </span>{' '}
              creating with heart.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#C4B5FD]">
              {about.intro || home.shortIntro}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#memories"
                className="rounded-full bg-gradient-to-r from-[#FF3E9D] to-[#FF7A45] px-6 py-3 text-sm font-bold text-white shadow-lg hover:opacity-95 transition"
              >
                Explore Memories
              </a>
              <Link
                href="/gallery"
                className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-[#FFF8F0] hover:bg-white/10 transition"
              >
                Open Photo Scrapbook
              </Link>
            </div>
          </div>

          {/* Scrapbook Polaroid Composition */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <div className="rotate-2 rounded-3xl border border-white/20 bg-[#FFF8F0] p-3 text-[#1A0B2E] shadow-2xl">
                <img
                  src={home.profileImageUrl || '/images/Portfolio_image.png'}
                  alt={home.fullName}
                  className="aspect-[4/4.5] w-full rounded-2xl object-cover object-top"
                />
                <p
                  className="pt-3 text-center text-lg italic"
                  style={{ fontFamily: 'var(--font-playfair), serif' }}
                >
                  {home.statusBadge || 'Live Life Beyond Limits'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* My Story + Favorite Things + Bucket List */}
      <section id="story" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/15 bg-white/5 p-7 backdrop-blur-md space-y-3">
            <h2
              className="text-2xl font-bold text-[#FFF8F0]"
              style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
            >
              My Story
            </h2>
            <p className="text-sm leading-relaxed text-[#C4B5FD]">{about.biography}</p>
          </div>

          <div className="rounded-3xl border border-pink-400/25 bg-gradient-to-b from-pink-500/10 to-transparent p-7 space-y-4">
            <h2
              className="flex items-center gap-2 text-2xl font-bold text-[#FFF8F0]"
              style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
            >
              <Heart className="h-5 w-5 text-[#FF3E9D]" />
              <span>Favorite Things</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-[#C4B5FD]">
              {FAVORITE_THINGS.map((fav) => (
                <li key={fav} className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF7A45]" />
                  <span>{fav}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-orange-400/25 bg-gradient-to-b from-orange-500/10 to-transparent p-7 space-y-4">
            <h2
              className="flex items-center gap-2 text-2xl font-bold text-[#FFF8F0]"
              style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
            >
              <Mountain className="h-5 w-5 text-[#FF7A45]" />
              <span>Bucket List</span>
            </h2>
            <ul className="space-y-2.5 text-sm">
              {BUCKET_LIST.map((b) => (
                <li key={b.item} className="flex items-center gap-2">
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      b.done ? 'text-emerald-400' : 'text-[#C4B5FD]/50'
                    }`}
                  />
                  <span className={b.done ? 'text-[#FFF8F0]' : 'text-[#C4B5FD]'}>{b.item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Memories, Travel & Adventures Scrapbook */}
      <section id="memories" className="bg-[#230E3D]/70 py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#FF7A45]">
                Life Journey &amp; Memories
              </span>
              <h2
                className="mt-1 text-3xl font-bold text-[#FFF8F0] sm:text-4xl"
                style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
              >
                Trips, Treks &amp; Frames
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF3E9D] hover:underline"
            >
              <Camera className="h-4 w-4" />
              <span>Full Gallery</span>
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...adventures.slice(0, 2), ...travel.slice(0, 2)].map((item: any, idx: number) => (
              <Link
                key={item.slug}
                href={item.activityType ? `/adventures/${item.slug}` : `/travel/${item.slug}`}
                className={`group rounded-2xl bg-[#FFF8F0] p-3 text-[#1A0B2E] shadow-xl transition hover:-translate-y-1 ${
                  idx % 2 === 0 ? '-rotate-1 hover:rotate-0' : 'rotate-1 hover:rotate-0'
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                  <img
                    src={item.coverImageUrl || '/images/harihar-fort-1.jpg'}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#FF3E9D]">
                  {item.activityType || item.city}
                </p>
                <h3
                  className="mt-0.5 text-lg font-bold"
                  style={{ fontFamily: 'var(--font-playfair), serif' }}
                >
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>

          {gallery.length > 0 && (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {gallery.slice(0, 6).map((g: any) => (
                <Link
                  key={g.title + g.imageUrl}
                  href="/gallery"
                  className="group aspect-square overflow-hidden rounded-2xl border border-white/15"
                >
                  <img
                    src={g.imageUrl}
                    alt={g.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Personal Stories & Milestones */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            className="text-3xl font-bold text-[#FFF8F0]"
            style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
          >
            Stories &amp; Milestones
          </h2>
          <Link href="/blog" className="text-sm font-semibold text-[#FF7A45] hover:underline">
            Read All Stories →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {blogs.map((post: any) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-3xl border border-white/15 bg-white/5 p-6 hover:border-[#FF3E9D]/50 transition"
            >
              <span className="text-xs font-semibold text-[#FF7A45]">{post.category}</span>
              <h3
                className="mt-2 text-xl font-bold text-[#FFF8F0] group-hover:text-[#FF3E9D] transition"
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                {post.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#C4B5FD]">{post.excerpt}</p>
            </Link>
          ))}
        </div>

        <div className="rounded-3xl border border-white/15 bg-gradient-to-r from-[#FF3E9D]/20 via-[#5B196A]/30 to-[#FF7A45]/20 p-8 flex flex-wrap items-center justify-between gap-6">
          <div>
            <h3
              className="text-2xl font-bold text-[#FFF8F0]"
              style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
            >
              Say Hello Anytime
            </h3>
            <p className="mt-1 text-sm text-[#C4B5FD]">
              {achievements.length}+ life &amp; career milestones — and always up for a good conversation.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#FFF8F0] px-6 py-3 text-sm font-bold text-[#1A0B2E] hover:bg-white transition"
          >
            <span>Send a Note</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <PersonalFooter
        ownerName={home.fullName}
        profileImageUrl={home.profileImageUrl}
        socials={socials}
      />
    </div>
  );
}
