import {
  Github,
  Linkedin,
  Instagram,
  Youtube,
  Twitter,
  Facebook,
  Globe,
  ArrowUpRight,
} from 'lucide-react';
import { getPublishedSocials } from '@/services/cmsData';
import { SectionHeader } from '@/components/shared/SectionHeader';

export const dynamic = 'force-dynamic';

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Github,
  Linkedin,
  Instagram,
  Youtube,
  Twitter,
  Facebook,
  Globe,
};

export default async function SocialPage() {
  const socials = await getPublishedSocials();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <SectionHeader
        eyebrow="Social Media"
        title="Find Me Across Platforms"
        subtitle="Connect for engineering collaborations, open-source code, travel films, and daily updates."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {socials.map((item: any) => {
          const Icon = SOCIAL_ICONS[item.iconName] || Globe;
          return (
            <a
              key={item.platform + item.username}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="theme-card group flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-theme-border bg-theme-surface-2 text-theme-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-theme-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-theme-primary" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-theme-text">
                  {item.platform}
                </h3>
                <p className="font-mono text-xs text-theme-primary">{item.username}</p>
                {item.bio && (
                  <p className="mt-3 text-xs leading-relaxed text-theme-muted">{item.bio}</p>
                )}
              </div>
              {item.followers && (
                <div className="mt-5 border-t border-theme-border pt-3 font-mono text-[11px] uppercase tracking-wider text-theme-muted">
                  {item.followers}
                </div>
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}
