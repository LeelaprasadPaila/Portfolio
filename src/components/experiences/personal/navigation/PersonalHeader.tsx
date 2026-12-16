'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Compass } from 'lucide-react';
import {
  useExperienceTransition,
  type UniverseKey,
} from '@/components/transitions/ExperienceTransitionController';

type NavLinkItem = {
  label: string;
  href: string;
  priority: 'primary' | 'secondary';
  universeTarget?: UniverseKey;
};

const PERSONAL_NAV: NavLinkItem[] = [
  { label: 'Home', href: '/personal', priority: 'primary' },
  { label: 'About Me', href: '/about', priority: 'primary' },
  { label: 'Gallery', href: '/gallery', priority: 'primary' },
  { label: 'Blog & Stories', href: '/blog', priority: 'primary' },
  { label: 'Adventures', href: '/adventures', priority: 'primary' },
  { label: 'Travel', href: '/travel', priority: 'primary', universeTarget: 'travel' },
  { label: 'Social', href: '/social', priority: 'primary' },
  { label: 'Contact', href: '/contact', priority: 'primary' },
  { label: 'Portfolio', href: '/portfolio', priority: 'secondary' },
  { label: 'Skills & Exp', href: '/skills-experience', priority: 'secondary' },
  { label: 'Certifications', href: '/certifications', priority: 'secondary' },
  { label: 'Achievements', href: '/achievements', priority: 'secondary' },
  { label: 'Resume', href: '/resume', priority: 'secondary' },
];

const OTHER_WORLDS: Array<{ id: UniverseKey; label: string; href: string }> = [
  { id: 'central', label: 'Gateway', href: '/' },
  { id: 'professional', label: 'Professional', href: '/professional' },
  { id: 'business', label: 'Business', href: '/business' },
  { id: 'travel', label: 'Travel', href: '/travel' },
];

export function PersonalHeader({ ownerName }: { ownerName: string }) {
  const pathname = usePathname();
  const { navigateToUniverse } = useExperienceTransition();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) =>
    href === '/personal'
      ? pathname === '/personal'
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-8">
      <div
        className={`mx-auto max-w-7xl rounded-3xl border px-5 py-2.5 transition-all duration-300 ${
          scrolled
            ? 'border-pink-400/35 bg-[#1A0B2E]/92 shadow-[0_12px_40px_rgba(255,62,157,0.2)] backdrop-blur-xl'
            : 'border-white/15 bg-[#1A0B2E]/65 backdrop-blur-md'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigateToUniverse('central', '/')}
            className="flex shrink-0 items-center gap-2.5 text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#FF3E9D] to-[#FF7A45] text-white font-bold text-xs shadow">
              LP
            </span>
            <span
              className="text-sm font-bold text-[#FFF8F0]"
              style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
            >
              {ownerName.split(' ')[0]}
            </span>
          </button>

          {/* Primary Highlighted Personal Links */}
          <nav className="hidden lg:flex items-center gap-4">
            {PERSONAL_NAV.filter((l) => l.priority === 'primary').map((l) => {
              const active = isActive(l.href);
              if (l.universeTarget) {
                return (
                  <button
                    key={l.label}
                    type="button"
                    onClick={() => navigateToUniverse(l.universeTarget!, l.href)}
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                      active
                        ? 'bg-gradient-to-r from-[#FF3E9D] to-[#FF7A45] text-white'
                        : 'text-[#FFF8F0] hover:bg-white/10'
                    }`}
                  >
                    {l.label}
                  </button>
                );
              }
              return (
                <Link
                  key={l.label}
                  href={l.href}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? 'bg-gradient-to-r from-[#FF3E9D] to-[#FF7A45] text-white'
                      : 'text-[#FFF8F0] hover:bg-white/10'
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden xl:flex items-center gap-1 rounded-full border border-white/15 bg-black/25 p-1">
              {OTHER_WORLDS.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => navigateToUniverse(w.id, w.href)}
                  className="rounded-full px-2.5 py-1 text-[11px] font-medium text-purple-200/80 hover:bg-white/10 hover:text-white transition"
                >
                  {w.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((p) => !p)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#FFF8F0]"
              aria-label="Toggle personal menu"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Remaining Pages in Same Personal Theme */}
        <div className="hidden lg:flex items-center justify-between border-t border-white/10 mt-2 pt-1.5">
          <span className="text-[10px] uppercase tracking-[0.2em] text-pink-300/70">
            Also Explore
          </span>
          <div className="flex items-center gap-4">
            {PERSONAL_NAV.filter((l) => l.priority === 'secondary').map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.label}
                  href={l.href}
                  className={`text-[11px] font-medium transition ${
                    active ? 'text-[#FF7A45] font-semibold' : 'text-purple-200/70 hover:text-[#FFF8F0]'
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-3xl border border-pink-400/30 bg-[#1A0B2E]/95 p-5 backdrop-blur-xl lg:hidden space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {PERSONAL_NAV.map((l) => {
              const active = isActive(l.href);
              if (l.universeTarget) {
                return (
                  <button
                    key={l.label}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      navigateToUniverse(l.universeTarget!, l.href);
                    }}
                    className={`rounded-2xl px-3.5 py-2.5 text-left text-xs font-medium ${
                      active
                        ? 'bg-gradient-to-r from-[#FF3E9D] to-[#FF7A45] text-white'
                        : 'bg-white/5 text-[#FFF8F0]'
                    }`}
                  >
                    {l.label}
                  </button>
                );
              }
              return (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-2xl px-3.5 py-2.5 text-xs font-medium ${
                    active
                      ? 'bg-gradient-to-r from-[#FF3E9D] to-[#FF7A45] text-white'
                      : l.priority === 'primary'
                        ? 'bg-white/10 text-[#FFF8F0]'
                        : 'bg-white/5 text-purple-200/75'
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>
          <div className="border-t border-white/10 pt-3">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-pink-300">
              <Compass className="h-3.5 w-3.5" />
              Switch Universe
            </p>
            <div className="flex flex-wrap gap-2">
              {OTHER_WORLDS.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    navigateToUniverse(w.id, w.href);
                  }}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs text-pink-200"
                >
                  {w.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
