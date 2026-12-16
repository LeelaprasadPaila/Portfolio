'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Cpu, Menu, X } from 'lucide-react';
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

const BIZ_NAV: NavLinkItem[] = [
  { label: 'Home', href: '/business', priority: 'primary' },
  { label: 'Portfolio', href: '/portfolio', priority: 'primary' },
  { label: 'Skills & Exp', href: '/skills-experience', priority: 'primary' },
  { label: 'Certifications', href: '/certifications', priority: 'primary' },
  { label: 'About', href: '/about', priority: 'primary' },
  { label: 'Blog', href: '/blog', priority: 'primary' },
  { label: 'Contact', href: '/contact', priority: 'primary' },
  { label: 'Achievements', href: '/achievements', priority: 'secondary' },
  { label: 'Resume', href: '/resume', priority: 'secondary' },
  { label: 'Gallery', href: '/gallery', priority: 'secondary' },
  { label: 'Travel', href: '/travel', priority: 'secondary', universeTarget: 'travel' },
  { label: 'Adventures', href: '/adventures', priority: 'secondary' },
  { label: 'Social', href: '/social', priority: 'secondary' },
];

const UNIVERSES: Array<{ id: UniverseKey; label: string; href: string }> = [
  { id: 'central', label: 'Gateway', href: '/' },
  { id: 'personal', label: 'Personal', href: '/personal' },
  { id: 'professional', label: 'Professional', href: '/professional' },
  { id: 'travel', label: 'Travel', href: '/travel' },
];

export function BusinessHeader({ ownerName }: { ownerName: string }) {
  const pathname = usePathname();
  const { navigateToUniverse } = useExperienceTransition();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) =>
    href === '/business'
      ? pathname === '/business'
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-[#00F2FF]/30 bg-[#05070E]/92 shadow-[0_8px_32px_rgba(0,242,255,0.08)] backdrop-blur-xl'
          : 'border-white/10 bg-[#05070E]/75 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <button
          type="button"
          onClick={() => navigateToUniverse('central', '/')}
          className="flex shrink-0 items-center gap-3 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00F2FF]/45 bg-[#00F2FF]/10 text-[#00F2FF] shadow-[0_0_16px_rgba(0,242,255,0.2)]">
            <Cpu className="h-5 w-5" />
          </span>
          <div>
            <span
              className="block text-sm font-bold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-sora), sans-serif' }}
            >
              {ownerName}
            </span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.25em] text-[#00F2FF]">
              STUDIO // AI &amp; SYSTEMS
            </span>
          </div>
        </button>

        {/* Primary Highlighted Business Links */}
        <nav className="hidden lg:flex items-center gap-4">
          {BIZ_NAV.filter((n) => n.priority === 'primary').map((n) => {
            const active = isActive(n.href);
            return (
              <Link
                key={n.label}
                href={n.href}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  active
                    ? 'border border-[#00F2FF]/50 bg-[#00F2FF]/15 text-[#00F2FF]'
                    : 'text-white hover:text-[#00F2FF]'
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden xl:flex items-center gap-1 rounded-lg border border-white/10 bg-[#0B1120] p-1">
            {UNIVERSES.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => navigateToUniverse(u.id, u.href)}
                className="rounded px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-400 hover:bg-[#00F2FF]/15 hover:text-[#00F2FF] transition"
              >
                {u.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            className="lg:hidden rounded-lg border border-[#00F2FF]/30 p-2 text-[#00F2FF]"
            aria-label="Toggle studio menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Remaining Pages in Same Business Theme */}
      <div className="hidden lg:block border-t border-white/5 bg-[#070B14]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-1.5 sm:px-8">
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-500">
            MODULES // ALL SECTIONS
          </span>
          <div className="flex items-center gap-5">
            {BIZ_NAV.filter((n) => n.priority === 'secondary').map((n) => {
              const active = isActive(n.href);
              if (n.universeTarget) {
                return (
                  <button
                    key={n.label}
                    type="button"
                    onClick={() => navigateToUniverse(n.universeTarget!, n.href)}
                    className={`font-mono text-[11px] transition ${
                      active ? 'text-[#00F2FF]' : 'text-slate-400 hover:text-[#00F2FF]'
                    }`}
                  >
                    {n.label}
                  </button>
                );
              }
              return (
                <Link
                  key={n.label}
                  href={n.href}
                  className={`font-mono text-[11px] transition ${
                    active ? 'text-[#00F2FF]' : 'text-slate-400 hover:text-[#00F2FF]'
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#00F2FF]/20 bg-[#0B1120] px-5 py-4 lg:hidden space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {BIZ_NAV.map((n) => {
              const active = isActive(n.href);
              if (n.universeTarget) {
                return (
                  <button
                    key={n.label}
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      navigateToUniverse(n.universeTarget!, n.href);
                    }}
                    className={`rounded-lg border px-3 py-2 text-left text-xs ${
                      active
                        ? 'border-[#00F2FF]/60 bg-[#00F2FF]/15 text-[#00F2FF]'
                        : 'border-white/10 bg-[#05070E] text-slate-300'
                    }`}
                  >
                    {n.label}
                  </button>
                );
              }
              return (
                <Link
                  key={n.label}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg border px-3 py-2 text-xs ${
                    active
                      ? 'border-[#00F2FF]/60 bg-[#00F2FF]/15 text-[#00F2FF]'
                      : n.priority === 'primary'
                        ? 'border-white/15 bg-[#05070E] text-white font-semibold'
                        : 'border-white/10 bg-[#05070E]/60 text-slate-400'
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-2 border-t border-white/10 pt-3">
            {UNIVERSES.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  setOpen(false);
                  navigateToUniverse(u.id, u.href);
                }}
                className="rounded border border-white/15 px-3 py-1 font-mono text-xs text-[#00F2FF]"
              >
                {u.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
