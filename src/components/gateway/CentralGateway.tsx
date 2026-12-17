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
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Shield,
  Twitter,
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

const FOCUS_PILLS = [
  'AI & Neural Systems',
  'Technical Analytics',
  'Travel & Exploration',
  'Photography & Adventure',
];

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
    tag: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    href: string;
    bgImage: string;
    borderClass: string;
    accentColor: string;
    pillBg: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: 'personal',
      tag: 'PERSONAL • STORIES',
      titleLine1: 'Explore',
      titleLine2: 'My World.',
      description: 'Interests, lifestyle, photography & personal stories.',
      href: '/personal',
      bgImage: '/images/araku-valley-1.jpg',
      borderClass: 'border-white/10 hover:border-rose-400/50',
      accentColor: '#FDA4AF',
      pillBg: 'border-rose-400/30 bg-rose-500/15 text-rose-200',
      icon: Heart,
    },
    {
      id: 'professional',
      tag: 'PROFESSIONAL • CAREER',
      titleLine1: 'Discover',
      titleLine2: 'My Journey.',
      description: 'Career, qualifications, skills & achievements.',
      href: '/professional',
      bgImage: '/images/hyderabad-1.jpg',
      borderClass: 'border-white/10 hover:border-sky-400/50',
      accentColor: '#93C5FD',
      pillBg: 'border-sky-400/30 bg-sky-500/15 text-sky-200',
      icon: Briefcase,
    },
    {
      id: 'business',
      tag: 'BUSINESS • AI SYSTEMS',
      titleLine1: 'Explore',
      titleLine2: 'My Work.',
      description: 'AI systems, technical projects & engineering collaborations.',
      href: '/business',
      bgImage: '/images/projects/project-1-thumb.png',
      borderClass: 'border-white/10 hover:border-cyan-400/55',
      accentColor: '#67E8F9',
      pillBg: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
      icon: Code2,
    },
    {
      id: 'travel',
      tag: 'TRAVEL • EXPLORATION',
      titleLine1: 'Explore',
      titleLine2: 'Beyond Boundaries.',
      description: 'Destinations, adventures, photography & travel stories.',
      href: '/travel',
      bgImage: '/images/harihar-fort-1.jpg',
      borderClass: 'border-white/10 hover:border-amber-400/55',
      accentColor: '#FCD34D',
      pillBg: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
      icon: Compass,
    },
  ];

  const cards = allCards.filter((c) => availableExperiences.includes(c.id));

  const findSocial = (key: string, fallback: string) =>
    socials.find((s) => s.platform.toLowerCase().includes(key))?.url || fallback;

  const linkedinUrl = findSocial('linkedin', 'https://linkedin.com');
  const githubUrl = findSocial('github', 'https://github.com');
  const twitterUrl = findSocial('twitter', 'https://x.com');
  const instagramUrl = findSocial('instagram', 'https://instagram.com');

  const portraitSrc =
    profileImageUrl && !profileImageUrl.startsWith('/images/')
      ? profileImageUrl
      : '/images/landing-portrait.jpg';

  return (
    <div
      className="relative flex min-h-dvh flex-col justify-between bg-[#07090E] text-zinc-100 lg:h-dvh lg:overflow-hidden"
      style={{ fontFamily: 'var(--font-plus-jakarta), sans-serif' }}
    >
      {/* Subtle Dot-Matrix Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_25%,rgba(242,184,128,0.08),transparent_48%),radial-gradient(ellipse_at_25%_20%,rgba(56,189,248,0.05),transparent_48%)]"
      />

      {/* Top Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1920px] shrink-0 items-center justify-between px-4 pt-4 pb-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#121620] text-xs font-bold text-white">
            LP.
          </span>
          <span
            className="text-[11px] uppercase tracking-[0.24em] text-zinc-300"
            style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
          >
            {fullName}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-zinc-400" />
            <span>{location}</span>
          </span>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121620] px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-white/30 hover:bg-white/10 transition"
          >
            <Shield className="h-3.5 w-3.5 text-zinc-300" />
            <span>Admin</span>
          </Link>
        </div>
      </header>

      {/* Main Single-Viewport Bento Grid */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1920px] flex-1 flex-col justify-between gap-3.5 px-4 py-2 sm:px-6 lg:px-8 lg:min-h-0">
        {/* Row 1: Split Bento Hero */}
        <section className="grid flex-1 gap-3.5 lg:grid-cols-12 lg:min-h-0">
          {/* Left Hero Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1017]/90 p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4">
              <p
                className="text-[10px] uppercase tracking-[0.26em] text-zinc-400"
                style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
              >
                01 // PORTFOLIO UNIVERSE
              </p>

              <h1
                className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-4xl xl:text-[48px]"
                style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
              >
                One Identity.
                <br />
                Many Stories.
                <br />
                <span className="text-[#F2B880]">Endless Possibilities.</span>
              </h1>

              <p className="max-w-lg text-xs leading-relaxed text-zinc-400 sm:text-sm">
                {shortIntro}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {FOCUS_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-zinc-300"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <p
              className="pt-4 text-[10px] uppercase tracking-[0.24em] text-zinc-400"
              style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
            >
              Select a universe to explore ↓
            </p>
          </motion.div>

          {/* Right Portrait Bento Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="relative flex min-h-[300px] flex-col items-center justify-start overflow-hidden rounded-2xl border border-white/10 bg-[#0D1017]/90 pt-5 lg:col-span-5 lg:min-h-0"
          >
            {/* Subtle Lunar / Orbital Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-5 h-44 w-44 rounded-full border border-white/10 bg-[radial-gradient(circle_at_35%_35%,rgba(255,255,255,0.12),rgba(13,16,23,0.95)_70%)] opacity-65"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(242,184,128,0.1),transparent_58%)]"
            />

            <img
              src={portraitSrc}
              alt={fullName}
              className="relative z-10 h-64 w-auto object-contain object-top mix-blend-lighten sm:h-72 lg:h-[86%]"
            />

            {/* Bottom Gradient Fade */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/85 to-transparent"
            />

            {/* Floating Glass Nameplate */}
            <div className="absolute inset-x-4 bottom-3.5 z-20 mx-auto max-w-sm rounded-xl border border-white/12 bg-[#0B0E14]/90 px-4 py-2.5 text-center backdrop-blur-md shadow-xl">
              <p className="text-sm font-bold text-white sm:text-base">{fullName}</p>
              <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
                <span
                  className="text-[9px] uppercase tracking-[0.18em] text-zinc-400"
                  style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
                >
                  {currentRole}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[9px] font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Available for collaborations
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Row 2: 4 Universe Bento Cards */}
        <section className="grid shrink-0 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={() => navigateToUniverse(card.id, card.href)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + idx * 0.05 }}
                whileHover={{ y: -3 }}
                className={`group relative flex min-h-[175px] lg:min-h-[192px] flex-col justify-between overflow-hidden rounded-2xl border ${card.borderClass} bg-[#0D1017] p-4.5 p-5 text-left transition-all duration-300`}
              >
                <img
                  src={card.bgImage}
                  alt={card.tag}
                  className="absolute inset-0 h-full w-full object-cover opacity-35 transition duration-700 group-hover:scale-105 group-hover:opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090B11]/95 via-[#090B11]/75 to-[#090B11]/55" />

                {/* Top Tag + Icon */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className="text-[9px] uppercase tracking-[0.18em] text-zinc-300"
                    style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
                  >
                    {card.tag}
                  </span>
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-black/50 backdrop-blur-sm"
                    style={{ color: card.accentColor }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Card Copy */}
                <div className="relative z-10 my-2 space-y-1">
                  <h2
                    className="text-lg font-bold leading-snug text-white xl:text-xl"
                    style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
                  >
                    {card.titleLine1}
                    <br />
                    {card.titleLine2}
                  </h2>
                  <p className="line-clamp-2 text-[11px] leading-relaxed text-zinc-300/80">
                    {card.description}
                  </p>
                </div>

                {/* Pill CTA */}
                <div className="relative z-10 pt-1">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition group-hover:brightness-110 ${card.pillBg}`}
                  >
                    <span>Enter Universe</span>
                    <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </section>

        {/* Row 3: Compact Bento Footer */}
        <footer className="mb-3 flex shrink-0 flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0D1017]/90 px-5 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="text-[10px] uppercase tracking-[0.2em] text-zinc-400"
              style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
            >
              Let&apos;s Connect
            </span>
            <div className="flex items-center gap-1.5">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:border-white/35 hover:text-white transition"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:border-white/35 hover:text-white transition"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
              <a
                href={twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:border-white/35 hover:text-white transition"
              >
                <Twitter className="h-3.5 w-3.5" />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:border-white/35 hover:text-white transition"
              >
                <Instagram className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${contactEmail}`}
                aria-label="Email"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:border-white/35 hover:text-white transition"
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
            </div>
            <span className="hidden md:inline text-[11px] text-zinc-500">
              • © {new Date().getFullYear()} LP. {fullName.toUpperCase()} · All rights reserved.
            </span>
          </div>

          <Link
            href="/resume"
            className="inline-flex items-center gap-2 rounded-xl bg-[#F5B942] px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-[#f7c55f] transition"
          >
            <span>Download Resume</span>
            <Download className="h-3.5 w-3.5" />
          </Link>
        </footer>
      </main>
    </div>
  );
}
