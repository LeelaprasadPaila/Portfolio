import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  actionHref?: string;
  actionLabel?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  actionHref,
  actionLabel,
}: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-theme-primary">
          {eyebrow}
        </span>
        <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-theme-text sm:text-3xl">
          {title}
        </h2>
        {subtitle && <p className="mt-2 max-w-2xl text-sm text-theme-muted">{subtitle}</p>}
      </div>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-theme-primary hover:underline shrink-0"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
