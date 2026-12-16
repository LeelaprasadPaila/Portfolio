'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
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

const PROF_NAV: NavLinkItem[] = [
  { label: 'Home', href: '/professional', priority: 'primary' },
  { label: 'Projects', href: '/portfolio', priority: 'primary' },
  { label: 'Certifications', href: '/certifications', priority: 'primary' },
  { label: 'Skills & Exp', href: '/skills-experience', priority: 'primary' },
  { label: 'About & Edu', href: '/about', priority: 'primary' },
  { label: 'Achievements', href: '/achievements', priority: 'primary' },
  { label: 'Resume', href: '/resume', priority: 'primary' },
  { label: 'Contact', href: '/contact', priority: 'primary' },
  { label: 'Blog', href: '/blog', priority: 'secondary' },
  { label: 'Gallery', href: '/gallery', priority: 'secondary' },
  { label: 'Travel', href: '/travel', priority: 'secondary', universeTarget: 'travel' },
  { label: 'Adventures', href: '/adventures', priority: 'secondary' },
  { label: 'Social', href: '/social', priority: 'secondary' },
];

const UNIVERSES: Array<{ id: UniverseKey; label: string; href: string }> = [
  { id: 'central', label: 'Hub', href: '/' },
  { id: 'personal', label: 'Personal', href: '/personal' },
  { id: 'business', label: 'Business', href: '/business' },
  { id: 'travel', label: 'Travel', href: '/travel' },
];

export function ProfessionalHeader({ ownerName }: { ownerName: string }) {
  const pathname = usePathname();
  const { navigateToUniverse } = useExperienceTransition();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/professional'
      ? pathname === '/professional'
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <button
          type="button"
          onClick={() => navigateToUniverse('central', '/')}
          className="flex shrink-0 items-center gap-3 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[#141414] text-xs font-bold tracking-tighter text-[#141414]">
            LP
          </span>
          <span
            className="hidden sm:inline text-sm font-semibold tracking-tight text-[#141414]"
            style={{ fontFamily: 'var(--font-manrope), sans-serif' }}
          >
            {ownerName}
          </span>
        </button>

        {/* Primary Highlighted Navigation */}
        <nav className="hidden lg:flex items-center gap-5">
          {PROF_NAV.filter((n) => n.priority === 'primary').map((n) => {
            const active = isActive(n.href);
            return (
              <Link
                key={n.label}
                href={n.href}
                className={`relative text-xs font-semibold transition ${
                  active
                    ? 'text-[#1D4ED8]'
                    : 'text-[#141414] hover:text-[#1D4ED8]'
                }`}
              >
                {n.label}
                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-[#1D4ED8] transition-all ${
                    active ? 'w-full' : 'w-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden xl:flex items-center gap-2 border-l border-[#E5E7EB] pl-4">
            {UNIVERSES.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => navigateToUniverse(u.id, u.href)}
                className="text-[11px] font-medium text-[#6B7280] hover:text-[#1D4ED8] transition"
              >
                {u.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            className="lg:hidden rounded border border-[#E5E7EB] p-2 text-[#141414]"
            aria-label="Toggle professional menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Secondary Editorial Strip — Remaining Pages in Same Professional Theme */}
      <div className="hidden lg:block border-t border-[#F1F3F5] bg-[#FAFAFA]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-1.5 sm:px-8">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9CA3AF]">
            More Sections
          </span>
          <div className="flex items-center gap-5">
            {PROF_NAV.filter((n) => n.priority === 'secondary').map((n) => {
              const active = isActive(n.href);
              if (n.universeTarget) {
                return (
                  <button
                    key={n.label}
                    type="button"
                    onClick={() => navigateToUniverse(n.universeTarget!, n.href)}
                    className={`text-[11px] font-medium transition ${
                      active ? 'text-[#1D4ED8] font-semibold' : 'text-[#6B7280] hover:text-[#141414]'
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
                  className={`text-[11px] font-medium transition ${
                    active ? 'text-[#1D4ED8] font-semibold' : 'text-[#6B7280] hover:text-[#141414]'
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
        <div className="border-t border-[#E5E7EB] bg-[#F8F7F4] px-5 py-4 lg:hidden space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {PROF_NAV.map((n) => {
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
                    className={`rounded border px-3 py-2 text-left text-xs font-medium ${
                      active
                        ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'border-[#E5E7EB] bg-white text-[#141414]'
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
                  className={`rounded border px-3 py-2 text-xs font-medium ${
                    active
                      ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                      : n.priority === 'primary'
                        ? 'border-[#E5E7EB] bg-white text-[#141414] font-semibold'
                        : 'border-[#E5E7EB] bg-white/70 text-[#6B7280]'
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E5E7EB]">
            {UNIVERSES.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  setOpen(false);
                  navigateToUniverse(u.id, u.href);
                }}
                className="rounded border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs text-[#6B7280]"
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
