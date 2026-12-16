import Link from 'next/link';
import { Mountain, Mail, ArrowUpRight } from 'lucide-react';
import type { NavItemDTO, ThemeId } from '@/types/cms';

interface PublicFooterProps {
  siteName: string;
  footerText: string;
  contactEmail: string;
  navItems: NavItemDTO[];
  socials: Array<{ platform: string; url: string; username: string }>;
  themeId: ThemeId;
}

export function PublicFooter({
  siteName,
  footerText,
  contactEmail,
  navItems,
  socials,
  themeId,
}: PublicFooterProps) {
  return (
    <footer className="no-print border-t border-theme-border bg-theme-surface/70 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                  themeId === 'minimal-white'
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-theme-border bg-theme-surface-2 text-theme-primary'
                }`}
              >
                <Mountain className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-bold text-theme-text">{siteName}</span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-theme-muted">
              Engineering intelligent software, documenting global travel, and chasing mountain
              horizons — powered by a unified MongoDB CMS.
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-theme-primary hover:underline"
            >
              <Mail className="h-4 w-4" />
              <span>{contactEmail}</span>
            </a>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-theme-muted mb-4">
              Explore Pages
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-theme-muted hover:text-theme-text transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-theme-muted mb-4">
              Connect &amp; Manage
            </h3>
            <ul className="space-y-2 text-sm">
              {socials.slice(0, 5).map((s) => (
                <li key={s.platform}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-theme-muted hover:text-theme-primary transition"
                  >
                    <span>{s.platform}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-theme-border">
                <Link
                  href="/admin"
                  className="text-xs font-mono uppercase tracking-wider text-theme-primary hover:underline"
                >
                  Admin Dashboard →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-theme-border pt-6 text-xs text-theme-muted font-mono tracking-widest">
          <span>{footerText}</span>
          <span>© {new Date().getFullYear()} {siteName}</span>
        </div>
      </div>
    </footer>
  );
}
