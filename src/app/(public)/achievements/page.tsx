import { Award, ExternalLink } from 'lucide-react';
import { getPublishedAchievements } from '@/services/cmsData';
import { SectionHeader } from '@/components/shared/SectionHeader';

export const dynamic = 'force-dynamic';

export default async function AchievementsPage() {
  const achievements = await getPublishedAchievements();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <SectionHeader
        eyebrow="Achievements"
        title="Awards, Milestones & Credentials"
        subtitle="Recognitions, competitions, academic honors, and career milestones."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item: any) => (
          <div key={item.title} className="theme-card flex flex-col justify-between p-6 space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-theme-border bg-theme-surface-2 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-theme-primary">
                  <Award className="h-3.5 w-3.5" />
                  {item.category}
                </span>
                <span className="font-mono text-xs text-theme-muted">{item.date}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-theme-text">{item.title}</h3>
              <p className="text-xs font-medium text-theme-primary">{item.issuer}</p>
              <p className="text-xs leading-relaxed text-theme-muted">{item.description}</p>
            </div>

            {item.documentUrl && (
              <a
                href={item.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-theme-primary hover:underline"
              >
                <span>View Document</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
