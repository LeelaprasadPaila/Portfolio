import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { getProjectBySlug } from '@/services/cmsData';

export const dynamic = 'force-dynamic';

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project: any = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <Link
        href="/portfolio"
        className="inline-flex items-center gap-2 text-sm font-medium text-theme-muted hover:text-theme-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Portfolio</span>
      </Link>

      <div className="space-y-4">
        <span className="font-mono text-xs uppercase tracking-widest text-theme-primary">
          {project.category}
        </span>
        <h1 className="font-display text-3xl font-bold text-theme-text sm:text-5xl">
          {project.title}
        </h1>
        <p className="text-lg text-theme-muted">{project.summary}</p>
        <div className="flex flex-wrap gap-2">
          {(project.technologies || []).map((t: string) => (
            <span
              key={t}
              className="rounded-lg border border-theme-border bg-theme-surface px-3 py-1 font-mono text-xs text-theme-text"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="theme-btn-secondary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
            >
              <Github className="h-4 w-4" />
              <span>GitHub Repository</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="theme-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Live Project</span>
            </a>
          )}
        </div>
      </div>

      {project.coverImageUrl && (
        <div className="theme-card overflow-hidden">
          <img
            src={project.coverImageUrl}
            alt={project.title}
            className="max-h-[460px] w-full object-cover"
          />
        </div>
      )}

      <div className="theme-card p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-xl font-bold text-theme-text">Project Overview</h2>
        <p className="whitespace-pre-line text-sm leading-7 text-theme-muted">
          {project.description || project.summary}
        </p>
      </div>
    </div>
  );
}
