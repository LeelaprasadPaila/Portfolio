import { GraduationCap, Compass, Target, Heart } from 'lucide-react';
import { getAboutData } from '@/services/cmsData';
import { SectionHeader } from '@/components/shared/SectionHeader';

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const about: any = await getAboutData();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <SectionHeader
        eyebrow="About Me"
        title={about.headline || 'A curious mind, always exploring.'}
        subtitle={about.intro}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="theme-card overflow-hidden p-3">
            <img
              src={(about.profileImages && about.profileImages[0]) || '/images/profile.png'}
              alt="Profile"
              className="aspect-[4/5] w-full rounded-xl object-cover object-top"
            />
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="theme-card p-6 sm:p-8 space-y-4">
            <h3 className="font-display text-xl font-bold text-theme-text">Biography &amp; Journey</h3>
            <p className="whitespace-pre-line text-sm leading-7 text-theme-muted">
              {about.biography}
            </p>
          </div>

          <div className="theme-card p-6 sm:p-8 space-y-3">
            <h3 className="font-display text-xl font-bold text-theme-text flex items-center gap-2">
              <Compass className="h-5 w-5 text-theme-primary" />
              <span>Philosophy</span>
            </h3>
            <p className="text-sm italic leading-relaxed text-theme-text/90">
              &ldquo;{about.philosophy}&rdquo;
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="theme-card p-6 space-y-4">
          <h3 className="font-display text-lg font-bold text-theme-text flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-theme-primary" />
            <span>Education</span>
          </h3>
          <div className="space-y-4">
            {(about.education || []).map((edu: any) => (
              <div key={edu.degree} className="border-l-2 border-theme-primary/50 pl-3.5">
                <span className="font-mono text-[11px] text-theme-primary">{edu.period}</span>
                <h4 className="font-semibold text-sm text-theme-text">{edu.degree}</h4>
                <p className="text-xs text-theme-muted">{edu.institution}</p>
                {edu.description && (
                  <p className="mt-1 text-xs text-theme-muted">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="theme-card p-6 space-y-4">
          <h3 className="font-display text-lg font-bold text-theme-text flex items-center gap-2">
            <Heart className="h-5 w-5 text-theme-primary" />
            <span>Personal Interests</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {(about.interests || []).map((interest: string) => (
              <span
                key={interest}
                className="rounded-lg border border-theme-border bg-theme-surface-2 px-3 py-1.5 text-xs font-medium text-theme-text"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        <div className="theme-card p-6 space-y-4">
          <h3 className="font-display text-lg font-bold text-theme-text flex items-center gap-2">
            <Target className="h-5 w-5 text-theme-primary" />
            <span>Goals Ahead</span>
          </h3>
          <ul className="space-y-2.5 text-xs leading-relaxed text-theme-muted">
            {(about.goals || []).map((goal: string) => (
              <li key={goal} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-theme-primary" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
