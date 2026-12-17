'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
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
  Moon,
  Shield,
  Sun,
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
  availableExperiences: string[];
  socials: Array<{ platform: string; url: string }>;
}

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

const TOP_NAV = [
  { label: 'Projects', href: '/portfolio' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'Blog', href: '/blog' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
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
  const [mode, setMode] = useState<'dark' | 'light'>('light');

  useEffect(() => {
    const saved = window.localStorage.getItem('gateway_mode');
    if (saved === 'light' || saved === 'dark') {
      setMode(saved);
    }
  }, []);

  const toggleMode = () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    window.localStorage.setItem('gateway_mode', next);
  };

  const isDark = mode === 'dark';

  const allCards: Array<{
    id: Exclude<UniverseKey, 'central'>;
    num: string;
    label: string;
    title: string;
    subtitle: string;
    bgImage: string;
    href: string;
    accentDark: string;
    accentLight: string;
    icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  }> = [
    {
      id: 'personal',
      num: '01',
      label: 'PERSONAL',
      title: 'Explore My World',
      subtitle: 'Stories, lifestyle & memories',
      bgImage: '/images/araku-valley-1.jpg',
      href: '/personal',
      accentDark: '#FDA4AF',
      accentLight: '#E11D48',
      icon: Heart,
    },
    {
      id: 'professional',
      num: '02',
      label: 'PROFESSIONAL',
      title: 'Career & Certs',
      subtitle: 'Skills, education & credentials',
      bgImage: '/images/hyderabad-1.jpg',
      href: '/professional',
      accentDark: '#93C5FD',
      accentLight: '#1D4ED8',
      icon: Briefcase,
    },
    {
      id: 'business',
      num: '03',
      label: 'BUSINESS',
      title: 'AI & Systems',
      subtitle: 'Full-stack builds & automation',
      bgImage: '/images/projects/project-1-thumb.png',
      href: '/business',
      accentDark: '#67E8F9',
      accentLight: '#0E7490',
      icon: Code2,
    },
    {
      id: 'travel',
      num: '04',
      label: 'TRAVEL',
      title: 'New Horizons',
      subtitle: 'Atlas, treks & photography',
      bgImage: '/images/harihar-fort-1.jpg',
      href: '/travel',
      accentDark: '#FCD34D',
      accentLight: '#B45309',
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
      : '/images/landing-portrait.png';

  const displayWord = (fullName.split('.')[0] || 'LEELAPRASAD').toUpperCase();

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative flex min-h-dvh flex-col justify-between overflow-x-hidden transition-colors duration-300 lg:h-dvh lg:overflow-hidden ${
          isDark ? 'bg-[#06080E] text-zinc-100' : 'bg-white text-[#141414]'
        }`}
        style={{ fontFamily: 'var(--font-plus-jakarta), sans-serif' }}
      >
        {/* Looping Background Video (/images/Bg.mp4) */}
        <video
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            isDark ? 'opacity-30' : 'opacity-15'
          }`}
        >
          <source src="/images/Bg.mp4" type="video/mp4" />
        </video>

        {/* Adaptive Mode Scrim */}
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 transition-colors duration-500 ${
            isDark
              ? 'bg-[radial-gradient(ellipse_at_50%_40%,rgba(242,184,128,0.12),rgba(6,8,14,0.82)_65%)]'
              : 'bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,255,255,0.82),rgba(255,255,255,0.95)_75%)]'
          }`}
        />

        {/* Editorial Top Navigation Bar */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: SMOOTH_EASE }}
          className="relative z-30 mx-auto flex w-full max-w-[1920px] shrink-0 flex-wrap items-center justify-between gap-4 px-5 pt-4 pb-2 sm:px-8 lg:px-12"
        >
          <div className="flex items-center gap-3.5">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-extrabold tracking-tight shadow-md ${
                isDark
                  ? 'bg-gradient-to-br from-[#F2B880] to-[#E56B55] text-zinc-950'
                  : 'bg-[#141414] text-white'
              }`}
            >
              LP
            </span>
            <div className="hidden sm:block">
              <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-[#141414]'}`}>
                {fullName}
              </p>
              <p className={`text-[11px] ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                {currentRole}
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {TOP_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-medium transition ${
                  isDark
                    ? 'text-zinc-300 hover:text-[#F2B880]'
                    : 'text-zinc-700 hover:text-[#C2410C]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 pr-1">
              {[
                { href: linkedinUrl, label: 'LinkedIn', Icon: Linkedin },
                { href: githubUrl, label: 'GitHub', Icon: Github },
                { href: twitterUrl, label: 'X', Icon: Twitter },
                { href: instagramUrl, label: 'Instagram', Icon: Instagram },
                { href: `mailto:${contactEmail}`, label: 'Email', Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  aria-label={label}
                  className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                    isDark
                      ? 'border-white/15 bg-white/[0.05] text-zinc-300 hover:border-[#F2B880]/50 hover:text-[#F2B880]'
                      : 'border-black/15 bg-white/70 text-zinc-700 hover:border-[#141414] hover:text-[#141414]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleMode}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                isDark
                  ? 'border-white/15 bg-white/[0.06] text-[#F2B880] hover:bg-white/15'
                  : 'border-black/15 bg-white/80 text-[#141414] hover:bg-white'
              }`}
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <Link
              href="/admin"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                isDark
                  ? 'border-white/15 bg-white/[0.06] text-zinc-200 hover:border-white/35 hover:bg-white/10'
                  : 'border-black/15 bg-white/80 text-[#141414] hover:border-black/40 hover:bg-white'
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </motion.header>

        {/* Main Editorial Stage */}
        <main className="relative z-10 mx-auto flex w-full max-w-[1920px] flex-1 flex-col justify-between gap-3 px-5 pb-4 sm:px-8 lg:min-h-0 lg:px-12">
          {/* Hero Poster Zone: Quote (Left) + Centered Portrait Over Giant Name + Numeral 04 (Right) */}
          <section className="relative flex flex-1 flex-col justify-between lg:min-h-0">
            {/* Giant Background Typography */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[46%] z-0 -translate-y-1/2 select-none overflow-hidden text-center"
            >
              <motion.p
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: SMOOTH_EASE }}
                className={`whitespace-nowrap text-[clamp(3.4rem,13vw,13rem)] font-black uppercase leading-none tracking-tighter ${
                  isDark
                    ? 'bg-gradient-to-r from-[#F2B880] via-[#FF5A3C] to-[#F2B880] bg-clip-text text-transparent opacity-85'
                    : 'bg-gradient-to-r from-[#EA580C] via-[#DC2626] to-[#EA580C] bg-clip-text text-transparent opacity-85'
                }`}
                style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
              >
                {displayWord}
              </motion.p>
            </div>

            {/* Upper Row: Quote Left & 04 Right */}
            <div className="relative z-20 flex items-start justify-between gap-6 pt-2 sm:pt-4">
              <motion.div
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: SMOOTH_EASE }}
                className="max-w-xs sm:max-w-sm space-y-2"
              >
                <span
                  className={`block font-serif text-3xl leading-none ${
                    isDark ? 'text-[#F2B880]' : 'text-[#EA580C]'
                  }`}
                >
                  “
                </span>
                <p
                  className={`text-xs font-bold uppercase leading-relaxed tracking-wider sm:text-sm ${
                    isDark ? 'text-zinc-100' : 'text-[#141414]'
                  }`}
                  style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
                >
                  {shortIntro}
                </p>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Link
                    href="/portfolio"
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-bold transition ${
                      isDark
                        ? 'bg-gradient-to-r from-[#F2B880] to-[#E56B55] text-zinc-950 hover:brightness-110'
                        : 'bg-[#141414] text-white hover:bg-[#EA580C]'
                    }`}
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                  <Link
                    href="/resume"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold backdrop-blur-md transition ${
                      isDark
                        ? 'border-white/20 bg-white/[0.06] text-zinc-200 hover:border-white/40'
                        : 'border-black/15 bg-white/75 text-[#141414] hover:border-black/40'
                    }`}
                  >
                    <Download className="h-3 w-3" />
                    <span>Resume</span>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: SMOOTH_EASE }}
                className="hidden sm:flex flex-col items-end select-none"
              >
                <svg viewBox="0 0 180 110" className="h-20 w-36 lg:h-24 lg:w-44">
                  <defs>
                    <pattern
                      id="diagHatchPoster"
                      width="6"
                      height="6"
                      patternTransform="rotate(45 0 0)"
                      patternUnits="userSpaceOnUse"
                    >
                      <line
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="6"
                        stroke={isDark ? '#F2B880' : '#141414'}
                        strokeOpacity={isDark ? '0.55' : '0.35'}
                        strokeWidth="2"
                      />
                    </pattern>
                  </defs>
                  <text
                    x="175"
                    y="92"
                    textAnchor="end"
                    fill="url(#diagHatchPoster)"
                    stroke={isDark ? '#F2B880' : '#141414'}
                    strokeOpacity={isDark ? '0.35' : '0.25'}
                    strokeWidth="1"
                    fontSize="96"
                    fontWeight="800"
                    fontFamily="var(--font-space-grotesk), sans-serif"
                  >
                    04
                  </text>
                </svg>
                <span
                  className={`-mt-2 text-[9px] uppercase tracking-[0.26em] ${
                    isDark ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                  style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
                >
                  Digital Universes
                </span>
              </motion.div>
            </div>

            {/* Centered Portrait Standing Cleanly Above the Card Dock */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: SMOOTH_EASE }}
              className="pointer-events-none relative z-10 mx-auto flex h-64 w-full max-w-md items-end justify-center sm:h-72 lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[94%]"
            >
              <img
                src={portraitSrc}
                alt={fullName}
                className={`h-full w-auto object-contain object-top ${
                  isDark
                    ? 'drop-shadow-[0_18px_45px_rgba(0,0,0,0.85)]'
                    : 'drop-shadow-[0_18px_40px_rgba(15,23,42,0.22)]'
                }`}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t ${
                  isDark
                    ? 'from-[#06080E] via-[#06080E]/75 to-transparent'
                    : 'from-white via-white/80 to-transparent'
                }`}
              />
              <div
                className={`pointer-events-auto absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border px-4 py-1 text-[11px] backdrop-blur-md ${
                  isDark
                    ? 'border-white/15 bg-[#0A0D15]/85 text-zinc-300'
                    : 'border-black/10 bg-white/85 text-zinc-700 shadow-sm'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <MapPin
                    className={`h-3 w-3 ${isDark ? 'text-[#F2B880]' : 'text-[#EA580C]'}`}
                  />
                  <span>{location}</span>
                  <span className="opacity-30">|</span>
                  <span className="inline-flex items-center gap-1 text-emerald-500 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Available
                  </span>
                </span>
              </div>
            </motion.div>
          </section>

          {/* Clean 4-Column Glassmorphic Universe Card Dock */}
          <section className="relative z-30 grid shrink-0 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card, idx) => {
              const Icon = card.icon;
              const accent = isDark ? card.accentDark : card.accentLight;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={() => navigateToUniverse(card.id, card.href)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.14 + idx * 0.06, ease: SMOOTH_EASE }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.985 }}
                  className={`group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border p-3.5 text-left backdrop-blur-xl transition-all duration-300 ${
                    isDark
                      ? 'border-white/20 bg-white/[0.07] shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_12px_32px_rgba(0,0,0,0.45)] hover:border-white/45 hover:bg-white/[0.11]'
                      : 'border-black/10 bg-white/75 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_10px_28px_rgba(15,23,42,0.08)] hover:border-black/30 hover:bg-white/95'
                  }`}
                >
                  {/* Glassmorphic Image Thumbnail */}
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/20">
                    <img
                      src={card.bgImage}
                      alt={card.label}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <span
                      className="absolute bottom-1.5 left-1.5 flex h-5 w-5 items-center justify-center rounded-md bg-black/55 backdrop-blur-sm"
                      style={{ color: card.accentDark }}
                    >
                      <Icon className="h-3 w-3" />
                    </span>
                  </div>

                  {/* Card Details */}
                  <div className="min-w-0 flex-1 space-y-1">
                    <span
                      className={`block text-[9px] font-semibold uppercase tracking-[0.2em] ${
                        isDark ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                      style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
                    >
                      {card.num} · {card.label}
                    </span>
                    <h2
                      className={`truncate text-sm font-bold ${
                        isDark ? 'text-white' : 'text-[#141414]'
                      }`}
                    >
                      {card.title}
                    </h2>
                    <p
                      className={`truncate text-[11px] ${
                        isDark ? 'text-zinc-300/80' : 'text-zinc-600'
                      }`}
                    >
                      {card.subtitle}
                    </p>
                    <span
                      className="inline-flex items-center gap-1 pt-0.5 text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: accent }}
                    >
                      <span>Enter Universe</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </section>
        </main>
      </div>
    </MotionConfig>
  );
}
