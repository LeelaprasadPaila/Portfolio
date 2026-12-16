'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ParallaxOrbs } from '@/components/themes/parallax3d/ParallaxOrbs';
import {
  ArrowRight,
  Compass,
  MapPin,
  Briefcase,
  Code2,
  Globe2,
  Mountain,
  Sparkles,
} from 'lucide-react';
import type { ThemeId } from '@/types/cms';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Briefcase,
  Code2,
  Globe2,
  Mountain,
  Sparkles,
};

interface HomeHeroProps {
  home: {
    greeting?: string;
    fullName: string;
    profileImageUrl: string;
    tagline: string;
    shortIntro: string;
    currentRole: string;
    location: string;
    statusBadge?: string;
    highlights?: Array<{ label: string; value: string; icon?: string }>;
  };
  themeId: ThemeId;
}

export function HomeHero({ home, themeId }: HomeHeroProps) {
  const isMinimal = themeId === 'minimal-white';
  const isGradients = themeId === 'dark-gradients';
  const isParallax = themeId === 'parallax-3d';
  const nameParts = home.fullName.split(' ');
  const firstName = nameParts[0] || home.fullName;
  const restName = nameParts.slice(1).join(' ');

  // THEME 4 PRESENTATION: 3D Neural Parallax + Ambient Video Hero
  if (isParallax) {
    return (
      <section className="relative overflow-hidden border-b border-theme-border">
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        >
          <source src="/images/Bg.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-theme-bg/60 to-theme-bg"
        />
        <ParallaxOrbs />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-theme-primary/40 bg-theme-surface/80 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-theme-primary backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-theme-primary animate-ping" />
                <span>3D NEURAL PARALLAX · {home.greeting || "HELLO, I'M"}</span>
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-theme-text sm:text-5xl lg:text-6xl leading-[1.04]">
                {firstName}{' '}
                <span className="bg-gradient-to-r from-[#00F2FF] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                  {restName}
                </span>
              </h1>

              <p className="font-display text-xl font-semibold text-theme-text/90 sm:text-2xl">
                {home.tagline}
              </p>

              <p className="max-w-xl text-base leading-relaxed text-theme-muted">
                {home.shortIntro}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-sm text-theme-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-theme-primary" />
                  <span>{home.location}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4 text-theme-primary" />
                  <span>{home.currentRole}</span>
                </span>
              </div>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href="/portfolio"
                  className="theme-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm"
                >
                  <span>Explore 3D Portfolio</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/travel"
                  className="theme-btn-secondary inline-flex items-center gap-2 px-6 py-3 text-sm hover:border-theme-primary transition"
                >
                  <Compass className="h-4 w-4 text-theme-primary" />
                  <span>Travel &amp; Adventures</span>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="theme-card relative mx-auto max-w-md overflow-hidden p-4">
                <div className="pointer-events-none absolute -top-14 -right-14 h-56 w-56 rounded-full bg-[#00F2FF]/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-14 -left-14 h-56 w-56 rounded-full bg-[#8B5CF6]/20 blur-3xl" />
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-theme-surface-2">
                  <img
                    src={home.profileImageUrl || '/images/Portfolio_image.png'}
                    alt={home.fullName}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-theme-border bg-theme-surface-2/80 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-theme-primary">
                      Neural Core · Active
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-theme-text">
                      {home.statusBadge || 'Live Life Beyond Limits'}
                    </p>
                  </div>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#00F2FF] shadow-[0_0_12px_#00F2FF]" />
                </div>
              </div>
            </motion.div>
          </div>

          {home.highlights && home.highlights.length > 0 && (
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {home.highlights.map((item) => {
                const Icon = ICON_MAP[item.icon || 'Sparkles'] || Sparkles;
                return (
                  <div key={item.label} className="theme-card p-4">
                    <div className="flex items-center gap-2 text-theme-primary">
                      <Icon className="h-4 w-4" />
                      <span className="font-display text-xl font-bold text-theme-text">
                        {item.value}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-theme-muted">{item.label}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    );
  }

  if (isGradients) {
    return (
      <section className="relative overflow-hidden border-b border-theme-border">
        <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-6 lg:px-8 lg:py-20 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center space-y-5"
          >
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#A855F7] via-[#EC4899] to-[#06B6D4] opacity-75 blur-md" />
              <img
                src={home.profileImageUrl || '/images/profile.png'}
                alt={home.fullName}
                className="relative h-32 w-32 rounded-full border-2 border-white/25 object-cover object-top sm:h-36 sm:w-36"
              />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-theme-border bg-theme-surface px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-theme-primary">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{home.greeting || "HELLO, I'M"} · {home.location}</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-theme-text sm:text-6xl leading-[1.05]">
              {firstName}{' '}
              <span className="bg-gradient-to-r from-[#A855F7] via-[#EC4899] to-[#06B6D4] bg-clip-text text-transparent">
                {restName}
              </span>
            </h1>

            <p className="max-w-2xl font-display text-xl font-medium text-theme-text/90 sm:text-2xl">
              {home.tagline}
            </p>

            <p className="max-w-xl text-sm leading-relaxed text-theme-muted sm:text-base">
              {home.shortIntro}
            </p>

            <div className="flex flex-wrap justify-center gap-3.5 pt-2">
              <Link
                href="/portfolio"
                className="theme-btn-primary inline-flex items-center gap-2 px-7 py-3 text-sm"
              >
                <span>Explore Portfolio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/adventures"
                className="theme-btn-secondary inline-flex items-center gap-2 px-7 py-3 text-sm hover:border-theme-primary transition"
              >
                <Compass className="h-4 w-4 text-theme-primary" />
                <span>My Adventures</span>
              </Link>
            </div>
          </motion.div>

          {home.highlights && home.highlights.length > 0 && (
            <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4 text-left">
              {home.highlights.map((item) => {
                const Icon = ICON_MAP[item.icon || 'Sparkles'] || Sparkles;
                return (
                  <div key={item.label} className="theme-card p-4">
                    <div className="flex items-center gap-2 text-theme-primary">
                      <Icon className="h-4 w-4" />
                      <span className="font-display text-2xl font-bold text-theme-text">
                        {item.value}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-theme-muted">{item.label}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden border-b border-theme-border">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`space-y-6 ${isMinimal ? 'lg:col-span-7 lg:order-2' : 'lg:col-span-7'}`}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-theme-border bg-theme-surface px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-theme-primary">
              <span className="h-2 w-2 rounded-full bg-theme-primary animate-pulse" />
              <span>{home.greeting || "HELLO, I'M"}</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-theme-text sm:text-5xl lg:text-6xl leading-[1.05]">
              <span>{firstName} </span>
              {restName && <span className="text-theme-primary">{restName}</span>}
            </h1>

            <p className="font-display text-xl font-semibold text-theme-text/90 sm:text-2xl">
              {home.tagline}
            </p>

            <p className="max-w-xl text-base leading-relaxed text-theme-muted">
              {home.shortIntro}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-theme-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-theme-primary" />
                <span>{home.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-theme-primary" />
                <span>{home.currentRole}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/portfolio"
                className="theme-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm"
              >
                <span>Explore Portfolio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/travel"
                className="theme-btn-secondary inline-flex items-center gap-2 px-6 py-3 text-sm hover:border-theme-primary transition"
              >
                <Compass className="h-4 w-4 text-theme-primary" />
                <span>Discover My Journey</span>
              </Link>
            </div>

            {home.highlights && home.highlights.length > 0 && (
              <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
                {home.highlights.map((item) => {
                  const Icon = ICON_MAP[item.icon || 'Sparkles'] || Sparkles;
                  return (
                    <div key={item.label} className="theme-card p-3.5">
                      <div className="flex items-center gap-2 text-theme-primary">
                        <Icon className="h-4 w-4" />
                        <span className="font-display text-xl font-bold text-theme-text">
                          {item.value}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-theme-muted">{item.label}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className={isMinimal ? 'lg:col-span-5 lg:order-1' : 'lg:col-span-5'}
          >
            <div className="theme-card relative mx-auto max-w-md overflow-hidden p-4">
              {!isMinimal && (
                <div className="pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full bg-theme-primary/20 blur-3xl" />
              )}

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-theme-surface-2">
                <img
                  src={home.profileImageUrl || '/images/profile.png'}
                  alt={home.fullName}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-theme-border bg-theme-surface-2/80 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-theme-muted">
                    Code · Travel · Explore
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-theme-text">
                    {home.statusBadge || 'Live Life Beyond Limits'}
                  </p>
                </div>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
