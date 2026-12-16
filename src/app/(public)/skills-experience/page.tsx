import { Briefcase, Award, Code2 } from 'lucide-react';
import { getSkillsAndExperience } from '@/services/cmsData';
import { SectionHeader } from '@/components/shared/SectionHeader';

export const dynamic = 'force-dynamic';

export default async function SkillsExperiencePage() {
  const { skills, experiences, certifications } = await getSkillsAndExperience();

  const groupedSkills = skills.reduce((acc: Record<string, any[]>, skill: any) => {
    const cat = skill.category || 'Tools';
    acc[cat] = acc[cat] || [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
      <SectionHeader
        eyebrow="Skills & Experience"
        title="Technical Stack & Career Timeline"
        subtitle="Languages, AI/ML frameworks, cloud tooling, professional roles, and verified credentials."
      />

      {/* Skills by Category */}
      <section className="space-y-6">
        <h3 className="font-display text-xl font-bold text-theme-text flex items-center gap-2">
          <Code2 className="h-5 w-5 text-theme-primary" />
          <span>Technical Skills</span>
        </h3>
        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(groupedSkills).map(([category, items]) => (
            <div key={category} className="theme-card p-6 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-theme-primary">
                {category}
              </span>
              <div className="space-y-3.5">
                {items.map((skill: any) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-theme-text">{skill.name}</span>
                      <span className="font-mono text-xs text-theme-primary">
                        {skill.proficiency}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-theme-surface-2">
                      <div
                        className="h-full rounded-full bg-theme-primary"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="space-y-6">
        <h3 className="font-display text-xl font-bold text-theme-text flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-theme-primary" />
          <span>Career Timeline</span>
        </h3>
        <div className="space-y-5">
          {experiences.map((exp: any) => (
            <div key={exp.role + exp.company} className="theme-card p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-xs text-theme-primary">
                    {exp.period} · {exp.type}
                  </span>
                  <h4 className="font-display text-xl font-bold text-theme-text">{exp.role}</h4>
                  <p className="text-sm font-medium text-theme-muted">
                    {exp.company} {exp.location ? `· ${exp.location}` : ''}
                  </p>
                </div>
                {exp.current && (
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-xs text-emerald-400 border border-emerald-500/30">
                    Current
                  </span>
                )}
              </div>
              <p className="text-sm text-theme-muted">{exp.description}</p>
              {exp.highlights && exp.highlights.length > 0 && (
                <ul className="space-y-1.5 text-xs text-theme-muted">
                  {exp.highlights.map((h: string) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-theme-primary" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
              {exp.technologies && exp.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.technologies.map((t: string) => (
                    <span
                      key={t}
                      className="rounded border border-theme-border px-2 py-0.5 font-mono text-[10px] text-theme-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="space-y-6">
        <h3 className="font-display text-xl font-bold text-theme-text flex items-center gap-2">
          <Award className="h-5 w-5 text-theme-primary" />
          <span>Certifications</span>
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert: any) => (
            <div key={cert.title} className="theme-card p-5 space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-theme-primary">
                {cert.category} · {cert.issueDate}
              </span>
              <h4 className="font-display text-base font-bold text-theme-text">{cert.title}</h4>
              <p className="text-xs text-theme-muted">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
