'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  MapPin,
  Mountain,
  FileText,
  Image as ImageIcon,
  Award,
  Mail,
  Palette,
  Upload,
  Plus,
  Compass,
  HardDrive,
  ArrowUpRight,
  Database,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { THEME_METADATA } from '@/themes/themeRegistry';
import type { ThemeId } from '@/types/cms';

interface StatsPayload {
  counts: {
    projects: number;
    travel: number;
    adventures: number;
    blogs: number;
    gallery: number;
    achievements: number;
    messages: number;
    unreadMessages: number;
  };
  activeTheme: ThemeId;
  chartData: Array<{ name: string; count: number }>;
  recentProjects: Array<{ _id: string; title: string; category: string; status: string }>;
  recentBlogs: Array<{ _id: string; title: string; category: string; status: string }>;
  recentMessages: Array<{ _id: string; name: string; subject: string; status: string }>;
}

const UNIVERSE_CARDS = [
  {
    name: 'Personal',
    subtitle: 'Digital Diary & Parallax',
    href: '/personal',
    accent: '#F472B6',
  },
  {
    name: 'Professional',
    subtitle: 'Editorial CV & Certs',
    href: '/professional',
    accent: '#60A5FA',
  },
  {
    name: 'Business',
    subtitle: 'AI & Systems Studio',
    href: '/business',
    accent: '#22D3EE',
  },
  {
    name: 'Travel',
    subtitle: 'Atlas & Exploration',
    href: '/travel',
    accent: '#F59E0B',
  },
];

export function DashboardOverview() {
  const [data, setData] = useState<StatsPayload | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((r) => r.json())
      .then((d) => {
        if (d.error) throw new Error(d.error);
        setData(d);
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load stats'));
  }, []);

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-sm text-rose-300">
        {error}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-28 animate-pulse rounded-2xl border border-white/10 bg-[#0B101D]"
          />
        ))}
      </div>
    );
  }

  const statCards = [
    {
      label: 'Projects',
      value: data.counts.projects,
      icon: Briefcase,
      href: '/admin/portfolio',
      accent: '#22D3EE',
    },
    {
      label: 'Travel Places',
      value: data.counts.travel,
      icon: MapPin,
      href: '/admin/travel',
      accent: '#F59E0B',
    },
    {
      label: 'Adventures',
      value: data.counts.adventures,
      icon: Mountain,
      href: '/admin/adventures',
      accent: '#34D399',
    },
    {
      label: 'Blog Posts',
      value: data.counts.blogs,
      icon: FileText,
      href: '/admin/blog',
      accent: '#A78BFA',
    },
    {
      label: 'Gallery Photos',
      value: data.counts.gallery,
      icon: ImageIcon,
      href: '/admin/gallery',
      accent: '#F472B6',
    },
    {
      label: 'Achievements',
      value: data.counts.achievements,
      icon: Award,
      href: '/admin/achievements',
      accent: '#60A5FA',
    },
    {
      label: `Inbox (${data.counts.unreadMessages} new)`,
      value: data.counts.messages,
      icon: Mail,
      href: '/admin/contact',
      accent: '#FB7185',
    },
  ];

  const themeMeta = THEME_METADATA[data.activeTheme] || THEME_METADATA['dark-futuristic'];

  return (
    <div className="space-y-6">
      {/* Hero Command Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0D1424] via-[#090E1A] to-[#060912] p-6 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl"
        />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
              <Database className="h-3.5 w-3.5" />
              <span>MongoDB Connected · Live CMS</span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Digital Identity Command Center
            </h2>
            <p className="max-w-xl text-xs leading-relaxed text-slate-400">
              Manage your 4 public universes, Cloudinary media library, projects, certifications, and
              backups from one unified workspace.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/admin/portfolio"
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300 transition"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Project</span>
            </Link>
            <Link
              href="/admin/media"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition"
            >
              <Upload className="h-3.5 w-3.5 text-cyan-300" />
              <span>Cloudinary Media</span>
            </Link>
            <Link
              href="/admin/experiences"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition"
            >
              <Compass className="h-3.5 w-3.5 text-indigo-300" />
              <span>Experiences</span>
            </Link>
            <Link
              href="/admin/backup"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition"
            >
              <HardDrive className="h-3.5 w-3.5 text-amber-300" />
              <span>Backup</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stat Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B101D] p-5 transition hover:-translate-y-0.5 hover:border-white/25"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-[1.5px] opacity-60 transition group-hover:opacity-100"
                style={{
                  background: `linear-gradient(90deg, transparent, ${card.accent}, transparent)`,
                }}
              />
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">{card.label}</span>
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5"
                  style={{ color: card.accent }}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <p className="font-display text-3xl font-bold text-white">{card.value}</p>
                <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:text-white" />
              </div>
            </Link>
          );
        })}

        {/* Active Theme Card */}
        <Link
          href="/admin/themes"
          className="group relative overflow-hidden rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-400/10 to-[#0B101D] p-5 transition hover:-translate-y-0.5 hover:border-cyan-300/60"
        >
          <div className="flex items-center justify-between text-cyan-200">
            <span className="text-xs font-medium">Shared Theme</span>
            <Palette className="h-4 w-4 text-cyan-300" />
          </div>
          <p className="mt-3 truncate font-display text-lg font-bold text-white">
            {themeMeta.name}
          </p>
          <p className="mt-0.5 text-[11px] text-cyan-300/80">Customize tokens &amp; accents →</p>
        </Link>
      </section>

      {/* 4 Universe Quick Preview Strip */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {UNIVERSE_CARDS.map((u) => (
          <Link
            key={u.name}
            href={u.href}
            target="_blank"
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0A0F1B] px-4 py-3.5 hover:border-white/25 transition"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: u.accent, boxShadow: `0 0 12px ${u.accent}` }}
              />
              <div>
                <p className="text-xs font-semibold text-white">{u.name} Universe</p>
                <p className="text-[11px] text-slate-400">{u.subtitle}</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-white transition" />
          </Link>
        ))}
      </section>

      {/* Chart + Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/10 bg-[#0B101D] p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-white">
                Content Distribution
              </h3>
              <p className="text-[11px] text-slate-400">
                Records stored across MongoDB collections
              </p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.chartData}>
                <defs>
                  <linearGradient id="cmsBarGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity={0.95} />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity={0.55} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#080C16',
                    border: '1px solid rgba(34,211,238,0.25)',
                    borderRadius: '0.75rem',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="url(#cmsBarGrad)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0B101D] p-6 lg:col-span-5 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-white">Recent Activity</h3>
            <Link href="/admin/contact" className="text-[11px] text-cyan-300 hover:underline">
              Open Inbox
            </Link>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
              Latest Contact Messages
            </p>
            {data.recentMessages.length === 0 ? (
              <p className="text-xs text-slate-500">No contact messages yet.</p>
            ) : (
              data.recentMessages.map((msg) => (
                <div
                  key={msg._id}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#060912] px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-white">{msg.subject}</p>
                    <p className="truncate text-[11px] text-slate-400">{msg.name}</p>
                  </div>
                  <span className="ml-2 shrink-0 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                    {msg.status}
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
              Recent Projects
            </p>
            {data.recentProjects.length === 0 ? (
              <p className="text-xs text-slate-500">No projects yet.</p>
            ) : (
              data.recentProjects.slice(0, 3).map((p) => (
                <div
                  key={p._id}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#060912] px-3.5 py-2 text-xs"
                >
                  <span className="truncate font-medium text-slate-200">{p.title}</span>
                  <span className="ml-2 shrink-0 font-mono text-[10px] text-slate-400">
                    {p.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
