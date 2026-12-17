'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  Palette,
  Settings,
  Home,
  Briefcase,
  User,
  MapPin,
  Mountain,
  Code2,
  Image as ImageIcon,
  FileText,
  Share2,
  Award,
  FileCheck,
  Mail,
  Navigation,
  Search,
  FolderOpen,
  Shield,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Compass,
  Layers,
  Activity,
  HardDrive,
  Lock,
  MessageSquareQuote,
  Sparkles,
} from 'lucide-react';
import type { SessionPayload } from '@/lib/auth';

type NavGroup = {
  group: string;
  items: Array<{
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
  }>;
};

const NAV_GROUPS: NavGroup[] = [
  {
    group: 'Command',
    items: [{ label: 'Overview', href: '/admin', icon: LayoutDashboard }],
  },
  {
    group: 'Universes & Design',
    items: [
      { label: 'Experiences', href: '/admin/experiences', icon: Compass },
      { label: 'Theme Studio', href: '/admin/themes', icon: Palette },
      { label: 'Homepage Builder', href: '/admin/homepage', icon: Layers },
      { label: 'Navigation', href: '/admin/navigation', icon: Navigation },
    ],
  },
  {
    group: 'Career & Portfolio',
    items: [
      { label: 'Home Content', href: '/admin/home', icon: Home },
      { label: 'About Me', href: '/admin/about', icon: User },
      { label: 'Portfolio', href: '/admin/portfolio', icon: Briefcase },
      { label: 'Certifications', href: '/admin/certificates', icon: Award },
      { label: 'Skills & Exp', href: '/admin/skills', icon: Code2 },
      { label: 'Achievements', href: '/admin/achievements', icon: Sparkles },
      { label: 'Resume / CV', href: '/admin/resume', icon: FileCheck },
    ],
  },
  {
    group: 'Stories & Lifestyle',
    items: [
      { label: 'Travel Atlas', href: '/admin/travel', icon: MapPin },
      { label: 'Adventures', href: '/admin/adventures', icon: Mountain },
      { label: 'Gallery', href: '/admin/gallery', icon: ImageIcon },
      { label: 'Blog & Stories', href: '/admin/blog', icon: FileText },
      { label: 'Testimonials', href: '/admin/testimonials', icon: MessageSquareQuote },
      { label: 'Social Links', href: '/admin/social', icon: Share2 },
    ],
  },
  {
    group: 'Media & Operations',
    items: [
      { label: 'Media Library', href: '/admin/media', icon: FolderOpen },
      { label: 'Contact Inbox', href: '/admin/contact', icon: Mail },
      { label: 'Site Settings', href: '/admin/settings', icon: Settings },
      { label: 'SEO Settings', href: '/admin/seo', icon: Search },
      { label: 'Database Health', href: '/admin/health', icon: Activity },
      { label: 'Backup Manager', href: '/admin/backup', icon: HardDrive },
      { label: 'Security & Logs', href: '/admin/security', icon: Lock },
      { label: 'Admin Account', href: '/admin/user', icon: Shield },
    ],
  },
];

const QUICK_PREVIEWS = [
  { label: 'Gateway', href: '/' },
  { label: 'Personal', href: '/personal' },
  { label: 'Professional', href: '/professional' },
  { label: 'Business', href: '/business' },
  { label: 'Travel', href: '/travel' },
];

export function AdminShell({
  user,
  children,
}: {
  user: SessionPayload;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [navSearch, setNavSearch] = useState('');

  const activeLabel = useMemo(() => {
    for (const g of NAV_GROUPS) {
      const match = g.items.find((i) => i.href === pathname);
      if (match) return match.label;
    }
    return 'Admin Console';
  }, [pathname]);

  const filteredGroups = useMemo(() => {
    const q = navSearch.trim().toLowerCase();
    if (!q) return NAV_GROUPS;
    return NAV_GROUPS.map((g) => ({
      ...g,
      items: g.items.filter((i) => i.label.toLowerCase().includes(q)),
    })).filter((g) => g.items.length > 0);
  }, [navSearch]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col border-r border-white/10 bg-[#080C16]/95 text-slate-100 backdrop-blur-xl">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
        <Link href="/admin" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/40 bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 text-xs font-bold text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.18)]">
            LP.
          </span>
          <div>
            <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-cyan-400">
              Identity CMS
            </span>
            <h1 className="text-sm font-bold tracking-tight text-white">Command Center</h1>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Quick Sidebar Filter */}
      <div className="px-3 pt-3 pb-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            value={navSearch}
            onChange={(e) => setNavSearch(e.target.value)}
            placeholder="Jump to section..."
            className="w-full rounded-xl border border-white/10 bg-[#050811] py-2 pl-8 pr-3 text-xs text-slate-200 placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
          />
        </div>
      </div>

      {/* Grouped Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-5">
        {filteredGroups.map((group) => (
          <div key={group.group} className="space-y-1">
            <p className="px-2.5 font-mono text-[9px] uppercase tracking-[0.22em] text-slate-500">
              {group.group}
            </p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`group flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition ${
                    active
                      ? 'border border-cyan-400/35 bg-gradient-to-r from-cyan-400/15 to-indigo-500/10 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.08)]'
                      : 'border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 transition ${
                      active ? 'text-cyan-300' : 'text-slate-500 group-hover:text-slate-200'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Admin Profile + Logout */}
      <div className="border-t border-white/10 p-3 space-y-2 bg-[#060912]">
        <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-xs font-bold text-cyan-300">
            {user.name?.[0]?.toUpperCase() || 'A'}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">{user.name}</p>
            <p className="truncate font-mono text-[10px] text-slate-400">{user.email}</p>
          </div>
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/5 px-3 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/15 transition"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="relative flex min-h-screen bg-[#050810] text-slate-100">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(34,211,238,0.06),transparent_45%),radial-gradient(ellipse_at_85%_10%,rgba(99,102,241,0.06),transparent_45%)]"
      />

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen z-20">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-72 max-w-[85vw]">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/75 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Workspace */}
      <div className="relative z-10 flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#050810]/85 px-4 py-3 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-cyan-400">
                Admin Workspace
              </span>
              <span className="text-sm font-semibold text-white">{activeLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1 rounded-xl border border-white/10 bg-[#0A101D] p-1">
              {QUICK_PREVIEWS.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  target="_blank"
                  className="rounded-lg px-2.5 py-1 text-[11px] font-medium text-slate-400 hover:bg-white/10 hover:text-cyan-300 transition"
                >
                  {p.label}
                </Link>
              ))}
            </div>

            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/20 transition"
            >
              <span>View Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
