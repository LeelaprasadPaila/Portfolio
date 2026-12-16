'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Code2,
  Compass,
  Download,
  Github,
  Heart,
  Linkedin,
  Mail,
  MapPin,
  Shield,
} from 'lucide-react';
import {
  useExperienceTransition,
  type UniverseKey,
} from '@/components/transitions/ExperienceTransitionController';

interface CentralGatewayProps {
  fullName: string;
  shortIntro: string;
  currentRole: string;
  location: string;
  profileImageUrl: string;
  contactEmail: string;
  defaultExperience: string;
  availableExperiences: string[];
  socials: Array<{ platform: string; url: string }>;
}

export function CentralGateway({
  fullName,
  shortIntro,
  currentRole,
  location,
  profileImageUrl,
  contactEmail,
  availableExperiences,
  socials,
}: CentralGatewayProps) {
  const { navigateToUniverse } = useExperienceTransition();

  const allCards: Array<{
    id: Exclude<UniverseKey, 'central'>;
    num: string;
    label: string;
    microTag: string;
    titleLine1: string;
    titleLine2: string;
    italicLine2?: boolean;
    titleFont: string;
    description: string;
    href: string;
    bgImage: string;
    borderClass: string;
    accentColor: string;
    glowBg: string;
    hoverShadow: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: 'personal',
      num: '01',
      label: 'PERSONAL',
      microTag: 'Stories · Memories',
      titleLine1: 'Explore',
      titleLine2: 'My World.',
      italicLine2: true,
      titleFont: 'var(--font-playfair), serif',
      description: 'My memories, lifestyle, interests and personal journey.',
      href: '/personal',
      bgImage: '/images/araku-valley-1.jpg',
      borderClass: 'border-fuchsia-500/30 hover:border-fuchsia-400/80',
      accentColor: '#F472B6',
      glowBg: 'from-[#2D0E4A]/92 via-[#170826]/82 to-[#090510]/95',
      hoverShadow: 'hover:shadow-[0_18px_45px_rgba(244,114,182,0.18)]',
      icon: Heart,
    },
    {
      id: 'professional',
      num: '02',
      label: 'PROFESSIONAL',
      microTag: 'Career · Certs · CV',
      titleLine1: 'Discover',
      titleLine2: 'My Journey.',
      titleFont: 'var(--font-manrope), sans-serif',
      description: 'My career, qualifications, skills and achievements.',
      href: '/professional',
      bgImage: '/images/hyderabad-1.jpg',
      borderClass: 'border-sky-400/25 hover:border-sky-300/75',
      accentColor: '#60A5FA',
      glowBg: 'from-[#0B1C36]/92 via-[#071122]/85 to-[#050811]/95',
      hoverShadow: 'hover:shadow-[0_18px_45px_rgba(96,165,250,0.16)]',
      icon: Briefcase,
    },
    {
      id: 'business',
      num: '03',
      label: 'BUSINESS',
      microTag: 'AI · Systems',
      titleLine1: 'Explore',
      titleLine2: 'My Work.',
      titleFont: 'var(--font-sora), sans-serif',
      description: 'My projects, services, technical expertise and collaborations.',
      href: '/business',
      bgImage: '/images/projects/project-1-thumb.png',
      borderClass: 'border-cyan-400/30 hover:border-cyan-300/85',
      accentColor: '#22D3EE',
      glowBg: 'from-[#06202C]/92 via-[#05121A]/86 to-[#04080E]/96',
      hoverShadow: 'hover:shadow-[0_18px_45px_rgba(34,211,238,0.18)]',
      icon: Code2,
    },
    {
      id: 'travel',
      num: '04',
      label: 'TRAVEL',
      microTag: '17.38° N · Atlas',
      titleLine1: 'Explore',
      titleLine2: 'Beyond Boundaries.',
      italicLine2: true,
      titleFont: 'var(--font-cormorant), serif',
      description: 'My destinations, adventures, photography and travel stories.',
      href: '/travel',
      bgImage: '/images/harihar-fort-1.jpg',
      borderClass: 'border-amber-400/30 hover:border-amber-300/85',
      accentColor: '#F59E0B',
      glowBg: 'from-[#331A08]/88 via-[#1B0E05]/82 to-[#0B0704]/95',
      hoverShadow: 'hover:shadow-[0_18px_45px_rgba(245,158,11,0.18)]',
      icon: Compass,
    },
  ];

  const cards = allCards.filter((c) => availableExperiences.includes(c.id));
  const linkedinUrl =
    socials.find((s) => s.platform.toLowerCase().includes('linkedin'))?.url ||
    'https://linkedin.com';
  const githubUrl =
    socials.find((s) => s.platform.toLowerCase().includes('github'))?.url ||
    'https://github.com';

  return (
    <div
      className="relative flex min-h-dvh flex-col justify-between bg-[#06080D] text-zinc-100 lg:h-dvh lg:overflow-hidden"
      style={{ fontFamily: 'var(--font-plus-jakarta), sans-serif' }}
    >
      {/* Atmospheric Horizon & Celestial Crescent Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Deep space & warm lunar ambient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_32%,rgba(226,199,146,0.14),transparent_48%),radial-gradient(ellipse_at_22%_20%,rgba(99,102,241,0.06),transparent_45%),radial-gradient(ellipse_at_50%_100%,rgba(56,189,248,0.06),transparent_60%)]" />

        {/* Subtle starfield */}
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'radial-gradient(1px 1px at 14% 18%, rgba(255,255,255,0.55) 0, transparent 100%), radial-gradient(1px 1px at 28% 42%, rgba(226,199,146,0.5) 0, transparent 100%), radial-gradient(1.5px 1.5px at 44% 14%, rgba(255,255,255,0.45) 0, transparent 100%), radial-gradient(1px 1px at 82% 16%, rgba(255,255,255,0.5) 0, transparent 100%), radial-gradient(1px 1px at 91% 34%, rgba(226,199,146,0.45) 0, transparent 100%), radial-gradient(1px 1px at 58% 28%, rgba(255,255,255,0.35) 0, transparent 100%)',
          }}
        />

        {/* Detailed Crescent Moon behind portrait */}
        <svg
          viewBox="0 0 400 400"
          className="hidden lg:block absolute right-[11%] top-[5%] h-[360px] w-[360px] opacity-90"
        >
          <defs>
            <radialGradient id="moonSurface" cx="72%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#E2C792" stopOpacity="0.28" />
              <stop offset="45%" stopColor="#3B352C" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#06080D" stopOpacity="0.95" />
            </radialGradient>
            <linearGradient id="moonRim" x1="100%" y1="0%" x2="20%" y2="100%">
              <stop offset="0%" stopColor="#F5DEB3" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#E2C792" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#E2C792" stopOpacity="0" />
            </linearGradient>
            <mask id="crescentMask">
              <rect width="400" height="400" fill="black" />
              <circle cx="200" cy="200" r="165" fill="white" />
              <circle cx="152" cy="192" r="154" fill="black" />
            </mask>
          </defs>
          {/* Dark lunar sphere */}
          <circle cx="200" cy="200" r="165" fill="url(#moonSurface)" />
          {/* Subtle crater texture on lit crescent */}
          <g mask="url(#crescentMask)" opacity="0.55">
            <circle cx="295" cy="145" r="18" fill="#0B0E14" opacity="0.45" />
            <circle cx="320" cy="210" r="26" fill="#0B0E14" opacity="0.35" />
            <circle cx="275" cy="265" r="14" fill="#0B0E14" opacity="0.4" />
            <circle cx="245" cy="105" r="11" fill="#0B0E14" opacity="0.35" />
          </g>
          {/* Golden crescent rim */}
          <circle
            cx="200"
            cy="200"
            r="165"
            fill="none"
            stroke="url(#moonRim)"
            strokeWidth="2.2"
          />
        </svg>

        {/* Subtle horizon ridge & atmospheric mist */}
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          className="hidden lg:block absolute inset-x-0 bottom-[32%] h-24 w-full opacity-55"
        >
          <defs>
            <linearGradient id="horizonFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1A1F2B" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#06080D" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,105 L160,82 L310,96 L490,74 L670,92 L860,64 L1040,86 L1230,68 L1440,94 L1440,140 L0,140 Z"
            fill="url(#horizonFade)"
          />
        </svg>
      </div>

      {/* Top Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1380px] shrink-0 items-center justify-between px-5 py-3.5 sm:px-8">
        <div className="flex items-center gap-3.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-xs font-bold text-white shadow-[0_0_20px_rgba(226,199,146,0.15)]">
            LP.
          </span>
          <span
            className="text-[11px] uppercase tracking-[0.26em] text-zinc-300"
            style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
          >
            {fullName}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-zinc-300" />
            <span>{location}</span>
          </span>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-white/35 hover:bg-white/10 transition"
          >
            <Shield className="h-3.5 w-3.5" />
            <span>Admin</span>
          </Link>
        </div>
      </header>

      {/* Main Single-Viewport Stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-between gap-4 px-5 py-2 sm:px-8 lg:min-h-0">
        {/* Hero Row */}
        <section className="grid flex-1 items-center gap-6 lg:grid-cols-12 lg:min-h-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-3.5"
          >
            <h1
              className="text-4xl font-normal leading-[0.98] tracking-tight text-white sm:text-5xl xl:text-[64px]"
              style={{ fontFamily: 'var(--font-cormorant), serif' }}
            >
              One Identity.
              <br />
              Many Stories.
              <br />
              <span className="italic text-[#E2C792]">Endless Possibilities.</span>
            </h1>

            <div className="h-px w-48 bg-gradient-to-r from-[#E2C792]/70 to-transparent" />

            <p className="max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm">
              {shortIntro}
            </p>

            <p
              className="pt-1 text-[10px] uppercase tracking-[0.26em] text-zinc-400"
              style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
            >
              Select a universe to explore ↓
            </p>
          </motion.div>

          {/* Blended Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="relative flex items-end justify-center lg:col-span-6 lg:h-full lg:min-h-0"
          >
            <div className="relative flex h-64 w-full max-w-md items-end justify-center sm:h-72 lg:h-full lg:max-h-[43vh]">
              {/* Soft golden rim-light aura behind portrait matching lunar light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 bottom-6 top-4 rounded-full bg-[radial-gradient(circle_at_62%_38%,rgba(226,199,146,0.18),rgba(226,199,146,0.04)_48%,transparent_72%)] blur-xl"
              />

              {/* Feathered & color-graded portrait integrated into dark horizon */}
              <div
                className="relative flex h-full w-full items-end justify-center"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 68% 76% at 50% 44%, black 44%, rgba(0,0,0,0.72) 66%, transparent 96%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 68% 76% at 50% 44%, black 44%, rgba(0,0,0,0.72) 66%, transparent 96%)',
                }}
              >
                <img
                  src={
                    profileImageUrl && !profileImageUrl.startsWith('/images/')
                      ? profileImageUrl
                      : '/images/landing-portrait.jpg'
                  }
                  alt={fullName}
                  className="h-full w-auto object-contain object-bottom mix-blend-lighten contrast-[1.05] drop-shadow-[0_14px_40px_rgba(0,0,0,0.9)]"
                />
                {/* Subtle cool-dark vignette & warm right-side lunar rim tint */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_35%,rgba(226,199,146,0.12),transparent_48%),linear-gradient(to_top,#06080D_4%,rgba(6,8,13,0.55)_22%,transparent_48%)]"
                />
              </div>

              <div className="pointer-events-none absolute bottom-3 right-0 z-10 text-right sm:right-2">
                <p
                  className="text-xl italic text-[#E2C792] sm:text-2xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
                  style={{ fontFamily: 'var(--font-cormorant), serif' }}
                >
                  {fullName}
                </p>
                <p
                  className="text-[9px] uppercase tracking-[0.22em] text-zinc-400"
                  style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
                >
                  {currentRole}
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 4 Universe Cards Row */}
        <section className="grid shrink-0 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={() => navigateToUniverse(card.id, card.href)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 + idx * 0.06 }}
                whileHover={{ y: -5 }}
                className={`group relative flex min-h-[195px] lg:min-h-[218px] flex-col justify-between overflow-hidden rounded-2xl border ${card.borderClass} ${card.hoverShadow} bg-[#0B0F17] p-5 text-left transition-all duration-300`}
              >
                {/* Background image + universe gradient */}
                <img
                  src={card.bgImage}
                  alt={card.label}
                  className="absolute inset-0 h-full w-full object-cover opacity-35 transition duration-700 group-hover:scale-110 group-hover:opacity-55"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${card.glowBg}`} />

                {/* Top luminous accent hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 top-0 h-[1.5px] opacity-45 transition duration-300 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${card.accentColor}, transparent)`,
                  }}
                />

                {/* Business HUD corner ticks */}
                {card.id === 'business' && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-xl border border-cyan-400/15 group-hover:border-cyan-400/40 transition"
                  />
                )}

                {/* Card Header */}
                <div className="relative z-10 flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-xs font-semibold text-zinc-200"
                        style={{ fontFamily: 'var(--font-cormorant), serif' }}
                      >
                        {card.num}
                      </span>
                      <span
                        className="text-[9px] uppercase tracking-[0.2em] opacity-75"
                        style={{
                          color: card.accentColor,
                          fontFamily: 'var(--font-jetbrains), monospace',
                        }}
                      >
                        {card.microTag}
                      </span>
                    </div>
                    <span
                      className="mt-1 block text-[10px] uppercase tracking-[0.24em] text-zinc-400"
                      style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
                    >
                      {card.label}
                    </span>
                  </div>

                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/45 backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-white/35"
                    style={{
                      color: card.accentColor,
                      boxShadow: `0 0 18px ${card.accentColor}22`,
                    }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                {/* Card Title & Copy */}
                <div className="relative z-10 my-2 space-y-1.5">
                  <h2
                    className="text-xl font-semibold leading-tight text-white xl:text-[22px]"
                    style={{ fontFamily: card.titleFont }}
                  >
                    {card.titleLine1}
                    <br />
                    <span
                      className={card.italicLine2 ? 'italic font-normal' : ''}
                      style={card.italicLine2 ? { color: card.accentColor } : undefined}
                    >
                      {card.titleLine2}
                    </span>
                  </h2>
                  <p className="line-clamp-2 text-[11px] leading-relaxed text-zinc-300/85">
                    {card.description}
                  </p>
                </div>

                {/* Card CTA Pill */}
                <div className="relative z-10 flex items-center justify-between pt-1">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] transition group-hover:border-white/35 group-hover:bg-black/60"
                    style={{
                      color: card.accentColor,
                      fontFamily: 'var(--font-jetbrains), monospace',
                    }}
                  >
                    <span>Enter Universe</span>
                    <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </section>
      </main>

      {/* Compact Bottom Footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-[1380px] shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3 sm:px-8">
        <p className="text-[11px] text-zinc-500">
          • © {new Date().getFullYear()} {fullName}. All rights reserved.
        </p>

        <div className="flex items-center gap-2.5">
          <span
            className="hidden sm:inline text-[10px] uppercase tracking-[0.22em] text-zinc-500"
            style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
          >
            Let&apos;s Connect
          </span>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:border-white/40 hover:text-white transition"
          >
            <Linkedin className="h-3.5 w-3.5" />
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:border-white/40 hover:text-white transition"
          >
            <Github className="h-3.5 w-3.5" />
          </a>
          <a
            href={`mailto:${contactEmail}`}
            aria-label="Email"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:border-white/40 hover:text-white transition"
          >
            <Mail className="h-3.5 w-3.5" />
          </a>
        </div>

        <Link
          href="/resume"
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-white/35 hover:bg-white/10 transition"
        >
          <span>Download Resume</span>
          <Download className="h-3.5 w-3.5" />
        </Link>
      </footer>
    </div>
  );
}
