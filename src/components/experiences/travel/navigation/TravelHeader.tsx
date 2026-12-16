'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';
import {
  useExperienceTransition,
  type UniverseKey,
} from '@/components/transitions/ExperienceTransitionController';

const TRAVEL_NAV = [
  { label: 'Travel Home', href: '/travel' },
  { label: 'Destinations', href: '/travel#destinations' },
  { label: 'World Atlas', href: '/travel#atlas' },
  { label: 'Adventures', href: '/adventures' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Travel Stories', href: '/blog' },
  { label: 'Collaborate', href: '/contact' },
];

const UNIVERSES: Array<{ id: UniverseKey; label: string; href: string }> = [
  { id: 'central', label: 'Gateway', href: '/' },
  { id: 'personal', label: 'Personal', href: '/personal' },
  { id: 'professional', label: 'Professional', href: '/professional' },
  { id: 'business', label: 'Business', href: '/business' },
];

export function TravelHeader({ ownerName }: { ownerName: string }) {
  const pathname = usePathname();
  const { navigateToUniverse } = useExperienceTransition();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) =>
    href === '/travel'
      ? pathname === '/travel'
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || pathname !== '/travel'
          ? 'border-b border-white/10 bg-[#080B1A]/92 backdrop-blur-xl'
          : 'bg-gradient-to-b from-black/70 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => navigateToUniverse('central', '/')}
          className="flex items-center gap-2.5 text-left"
        >
          <Compass className="h-6 w-6 text-[#FF6B4A]" />
          <span
            className="text-xl italic font-semibold text-white"
            style={{ fontFamily: 'var(--font-cormorant), serif' }}
          >
            {ownerName.split(' ')[0]} · Atlas
          </span>
        </button>

        {/* Travel-Only Necessary Navigation */}
        <nav className="hidden lg:flex items-center gap-5">
          {TRAVEL_NAV.map((n) => {
            const active = !n.href.includes('#') && isActive(n.href);
            return (
              <Link
                key={n.label}
                href={n.href}
                className={`text-xs font-medium uppercase tracking-widest transition ${
                  active ? 'text-[#FF6B4A] font-semibold' : 'text-white/85 hover:text-[#FF6B4A]'
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden xl:flex items-center gap-1 rounded-full border border-white/15 bg-black/35 px-2 py-1 backdrop-blur-md">
            {UNIVERSES.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => navigateToUniverse(u.id, u.href)}
                className="rounded-full px-2.5 py-1 text-[11px] font-medium text-white/75 hover:bg-white/10 hover:text-white transition"
              >
                {u.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            className="lg:hidden rounded-full border border-white/25 bg-black/40 p-2 text-white"
            aria-label="Toggle travel menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#080B1A]/95 px-5 py-4 backdrop-blur-xl lg:hidden space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {TRAVEL_NAV.map((n) => (
              <Link
                key={n.label}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-xl bg-white/5 px-3 py-2 text-xs text-white"
              >
                {n.label}
              </Link>
            ))}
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
                className="rounded-full border border-white/15 px-3 py-1 text-xs text-orange-200"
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
