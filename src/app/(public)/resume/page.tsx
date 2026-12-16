import { Download, Mail, MapPin, Phone, Globe } from 'lucide-react';
import { getResumeData } from '@/services/cmsData';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { PrintResumeButton } from '@/components/shared/PrintResumeButton';

export const dynamic = 'force-dynamic';

export default async function ResumePage() {
  const resume: any = await getResumeData();

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <SectionHeader
          eyebrow="Resume / CV"
          title="Curriculum Vitae"
          subtitle="Structured professional profile, print-ready and dynamically managed from MongoDB."
        />
        <div className="flex flex-wrap gap-3">
          <PrintResumeButton />
          {resume.pdfUrl && (
            <a
              href={resume.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="theme-btn-secondary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </a>
          )}
        </div>
      </div>

      <div className="theme-card p-6 sm:p-10 space-y-8">
        {/* Header */}
        <header className="border-b border-theme-border pb-6 space-y-3">
          <h1 className="font-display text-3xl font-bold text-theme-text">{resume.fullName}</h1>
          <p className="text-base font-medium text-theme-primary">{resume.headline}</p>
          <div className="flex flex-wrap gap-4 text-xs text-theme-muted">
            {resume.email && (
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-theme-primary" />
                {resume.email}
              </span>
            )}
            {resume.phone && (
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-theme-primary" />
                {resume.phone}
              </span>
            )}
            {resume.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-theme-primary" />
                {resume.location}
              </span>
            )}
            {resume.website && (
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-theme-primary" />
                {resume.website}
              </span>
            )}
          </div>
        </header>

        {/* Summary */}
        <section className="space-y-2">
          <h2 className="font-mono text-xs uppercase tracking-widest text-theme-primary">
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed text-theme-muted">{resume.summary}</p>
        </section>

        {/* Experience */}
        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-theme-primary">
            Work Experience
          </h2>
          <div className="space-y-4">
            {(resume.experience || []).map((exp: any) => (
              <div key={exp.role + exp.company} className="space-y-1.5">
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-theme-text">
                    {exp.role} · <span className="text-theme-muted font-normal">{exp.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-theme-muted">{exp.period}</span>
                </div>
                <ul className="list-disc pl-5 text-xs text-theme-muted space-y-1">
                  {(exp.points || []).map((pt: string) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-widest text-theme-primary">
            Education
          </h2>
          {(resume.education || []).map((edu: any) => (
            <div key={edu.degree} className="flex flex-wrap justify-between gap-2">
              <div>
                <h3 className="font-semibold text-sm text-theme-text">{edu.degree}</h3>
                <p className="text-xs text-theme-muted">{edu.institution}</p>
              </div>
              <span className="font-mono text-xs text-theme-muted">{edu.period}</span>
            </div>
          ))}
        </section>

        {/* Skills */}
        <section className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-widest text-theme-primary">
            Technical Skills
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {(resume.skills || []).map((grp: any) => (
              <div key={grp.group} className="rounded-xl border border-theme-border bg-theme-surface-2/60 p-3.5">
                <h3 className="font-semibold text-xs text-theme-text mb-1.5">{grp.group}</h3>
                <p className="text-xs text-theme-muted">{(grp.items || []).join(', ')}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects & Certifications */}
        <div className="grid gap-6 sm:grid-cols-2">
          <section className="space-y-2.5">
            <h2 className="font-mono text-xs uppercase tracking-widest text-theme-primary">
              Key Projects
            </h2>
            {(resume.projects || []).map((p: any) => (
              <div key={p.name}>
                <h3 className="text-xs font-bold text-theme-text">{p.name}</h3>
                <p className="text-[11px] text-theme-muted">{p.summary}</p>
              </div>
            ))}
          </section>
          <section className="space-y-2.5">
            <h2 className="font-mono text-xs uppercase tracking-widest text-theme-primary">
              Certifications
            </h2>
            <ul className="list-disc pl-4 text-xs text-theme-muted space-y-1">
              {(resume.certifications || []).map((c: string) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
