'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Mountain, ArrowRight, Shield, Sun, Moon } from 'lucide-react';
import type { ColorMode, NavItemDTO, ThemeId } from '@/types/cms';

interface PublicNavbarProps {
  logoText: string;
  navItems: NavItemDTO[];
  themeId: ThemeId;
  initialMode: ColorMode;
}

export function PublicNavbar({
  logoText,
  navItems,
  themeId,
  initialMode,
}: PublicNavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mode, setMode] = useState<ColorMode>(initialMode);

  useEffect(() => {
    const key = `cms_color_mode_${themeId}`;
    const saved = window.localStorage.getItem(key) as ColorMode | null;
    const activeMode = saved === 'light' || saved === 'dark' ? saved : initialMode;
    setMode(activeMode);
    document.documentElement.setAttribute('data-mode', activeMode);
  }, [themeId, initialMode]);

  const toggleMode = () => {
    const next: ColorMode = mode === 'light' ? 'dark' : 'light';
    setMode(next);
    document.documentElement.setAttribute('data-mode', next);
    window.localStorage.setItem(`cms_color_mode_${themeId}`, next);
  };

  const isMinimal = themeId === 'minimal-white';
  const isGradients = themeId === 'dark-gradients';

  const headerWrapperClass = isGradients
    ? 'no-print sticky top-0 z-50 px-3 pt-3 sm:px-6'
    : 'no-print sticky top-0 z-50 border-b border-theme-border bg-theme-bg/90 backdrop-blur-xl transition-colors';

  const innerBarClass = isGradients
    ? 'mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border border-theme-border bg-theme-surface/85 px-4 py-3 shadow-lg backdrop-blur-xl sm:px-6'
    : 'mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8';

  return (
    <header className={headerWrapperClass}>
      <div className={innerBarClass}>
        <Link href="/" className="flex items-center gap-2.5 group">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
              isMinimal
                ? 'border-theme-text bg-theme-text text-theme-bg'
                : isGradients
                ? 'border-transparent bg-gradient-to-br from-[#A855F7] to-[#EC4899] text-white'
                : 'border-theme-primary/40 bg-theme-primary/10 text-theme-primary'
            }`}
          >
            <Mountain className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold leading-none tracking-tight text-theme-text">
              {logoText}
            </span>
            {themeId === 'dark-futuristic' && (
              <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-theme-primary">
                SYS // ONLINE
              </span>
            )}
            {themeId === 'parallax-3d' && (
              <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-theme-primary">
                3D NEURAL // LIVE
              </span>
            )}
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                target={item.isExternal ? '_blank' : undefined}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? isMinimal
                      ? 'bg-theme-text text-theme-bg'
                      : isGradients
                      ? 'bg-gradient-to-r from-[#A855F7]/25 to-[#EC4899]/25 text-theme-text border border-theme-primary/45'
                      : 'bg-theme-primary/15 text-theme-primary border border-theme-primary/35'
                    : 'text-theme-muted hover:text-theme-text hover:bg-theme-surface-2'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMode}
            title={`Switch to ${mode === 'light' ? 'Dark' : 'Light'} Mode`}
            aria-label={`Switch to ${mode === 'light' ? 'Dark' : 'Light'} Mode`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-theme-border bg-theme-surface text-theme-text hover:border-theme-primary transition"
          >
            {mode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <Link
            href="/admin"
            title="Admin CMS"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-theme-border px-2.5 py-1.5 text-xs font-medium text-theme-muted hover:text-theme-text transition"
          >
            <Shield className="h-3.5 w-3.5" />
            <span>CMS</span>
          </Link>

          <Link
            href="/contact"
            className="theme-btn-primary hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs"
          >
            <span>Let&apos;s Connect</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-theme-border text-theme-text"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden mt-2 border-t border-theme-border bg-theme-surface px-4 py-4 sm:px-6 rounded-b-2xl">
          <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-theme-primary text-[var(--theme-btn-text)]'
                      : 'border border-theme-border text-theme-text hover:border-theme-primary/50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-theme-border px-3 py-2.5 text-sm font-medium text-theme-muted hover:text-theme-text"
            >
              Admin CMS
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
