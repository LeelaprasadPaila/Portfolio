'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Github, Search, Star } from 'lucide-react';

interface ProjectItem {
  _id?: string;
  title: string;
  slug: string;
  summary: string;
  category: string;
  technologies: string[];
  coverImageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export function PortfolioExplorer({ projects }: { projects: ProjectItem[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))];
  }, [projects]);

  const featured = useMemo(() => projects.filter((p) => p.featured), [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.technologies || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, category, query]);

  return (
    <div className="space-y-12">
      {/* Featured Banner */}
      {featured.length > 0 && (
        <section>
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-theme-primary">
            <Star className="h-4 w-4" />
            <span>Featured Projects</span>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {featured.slice(0, 2).map((p) => (
              <div key={p.slug} className="theme-card grid overflow-hidden sm:grid-cols-5">
                <div className="sm:col-span-2 bg-theme-surface-2">
                  <img
                    src={p.coverImageUrl || '/images/araku-valley-1.jpg'}
                    alt={p.title}
                    className="h-full w-full object-cover min-h-[180px]"
                  />
                </div>
                <div className="flex flex-col justify-between p-5 sm:col-span-3">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-theme-primary">
                      {p.category}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-theme-text">{p.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-theme-muted">{p.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {(p.technologies || []).map((t) => (
                        <span
                          key={t}
                          className="rounded border border-theme-border px-2 py-0.5 font-mono text-[10px] text-theme-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-4 pt-3 border-t border-theme-border text-xs font-semibold">
                    <Link
                      href={`/portfolio/${p.slug}`}
                      className="inline-flex items-center gap-1 text-theme-primary hover:underline"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-theme-muted hover:text-theme-text"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-theme-muted hover:text-theme-text"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Search & Filter */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'theme-btn-primary'
                  : 'border border-theme-border bg-theme-surface text-theme-muted hover:text-theme-text'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-theme-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tech..."
            className="w-full rounded-xl border border-theme-border bg-theme-surface py-2 pl-9 pr-3 text-sm text-theme-text placeholder:text-theme-muted focus:border-theme-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="theme-card p-12 text-center text-sm text-theme-muted">
          No projects match your current filter.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article key={project.slug} className="theme-card flex flex-col overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden bg-theme-surface-2">
                <img
                  src={project.coverImageUrl || '/images/araku-valley-1.jpg'}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-theme-primary">
                  {project.category}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-theme-text">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-theme-muted">
                  {project.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(project.technologies || []).map((t) => (
                    <span
                      key={t}
                      className="rounded border border-theme-border px-2 py-0.5 font-mono text-[10px] text-theme-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-theme-border pt-3 text-xs font-semibold">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1 text-theme-primary hover:underline"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <div className="flex items-center gap-3 text-theme-muted">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <Github className="h-4 w-4 hover:text-theme-text" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Live">
                        <ExternalLink className="h-4 w-4 hover:text-theme-text" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
