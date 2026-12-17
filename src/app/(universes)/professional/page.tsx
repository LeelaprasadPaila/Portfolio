import Link from 'next/link';
import { FileCheck, Mail, ArrowUpRight, GraduationCap, Briefcase, Award } from 'lucide-react';
import {
  getAboutData,
  getHomeData,
  getPublishedCertifications,
  getPublishedProjects,
  getResumeData,
  getSiteSettings,
  getSkillsAndExperience,
} from '@/services/cmsData';
import { ProfessionalHeader } from '@/components/experiences/professional/navigation/ProfessionalHeader';
import { ProfessionalFooter } from '@/components/experiences/professional/navigation/ProfessionalFooter';
import { CertificationsGrid } from '@/components/certifications/CertificationsGrid';

export const dynamic = 'force-dynamic';

export default async function ProfessionalUniversePage() {
  const [homeData, about, career, certificates, resume, settings, profProjects] = await Promise.all([
    getHomeData(),
    getAboutData(),
    getSkillsAndExperience(),
    getPublishedCertifications(),
    getResumeData(),
    getSiteSettings(),
    getPublishedProjects('professional'),
  ]);

  const { home, achievements } = homeData;
  const projects = profProjects;
  const { skills, experiences } = career;

  return (
    <div
      data-theme="minimal-white"
      data-mode="light"
      data-universe="professional"
      className="min-h-screen bg-white text-[#141414]"
      style={{ fontFamily: 'var(--font-inter), sans-serif' }}
    >
      <ProfessionalHeader ownerName={home.fullName} />

      {/* Swiss Editorial Hero */}
      <section className="border-b border-[#E5E7EB] bg-[#F8F7F4]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid items-center gap-12 md:grid-cols-12">
            <div className="md:col-span-8 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#1D4ED8]">
                Executive Portfolio · {home.location}
              </p>
              <h1
                className="text-4xl font-normal tracking-tight text-[#141414] sm:text-6xl leading-[1.05]"
                style={{ fontFamily: 'var(--font-dm-serif), serif' }}
              >
                {home.fullName}
              </h1>
              <p
                className="text-xl font-semibold text-[#141414]/85"
                style={{ fontFamily: 'var(--font-manrope), sans-serif' }}
              >
                {home.currentRole}
              </p>
              <p className="max-w-2xl text-sm leading-7 text-[#6B7280]">
                {resume.summary || home.shortIntro}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#141414] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition"
                >
                  <FileCheck className="h-4 w-4" />
                  <span>Resume / Download PDF</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 py-2.5 text-xs font-semibold text-[#141414] hover:border-[#141414] transition"
                >
                  <Mail className="h-4 w-4" />
                  <span>Contact for Roles</span>
                </Link>
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="mx-auto max-w-xs border border-[#E5E7EB] bg-white p-2.5 shadow-sm">
                <img
                  src={home.profileImageUrl || '/images/profile.png'}
                  alt={home.fullName}
                  className="aspect-square w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section id="experience" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <h2
              className="flex items-center gap-2 text-2xl font-bold text-[#141414]"
              style={{ fontFamily: 'var(--font-manrope), sans-serif' }}
            >
              <Briefcase className="h-5 w-5 text-[#1D4ED8]" />
              <span>Professional Experience</span>
            </h2>
            <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {experiences.map((exp: any) => (
                <div key={exp.role + exp.company} className="py-5 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-[#141414]">{exp.role}</h3>
                    <span className="font-mono text-xs text-[#6B7280]">{exp.period}</span>
                  </div>
                  <p className="text-xs font-semibold text-[#1D4ED8]">{exp.company}</p>
                  <p className="text-xs leading-relaxed text-[#6B7280]">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2
                className="flex items-center gap-2 text-2xl font-bold text-[#141414]"
                style={{ fontFamily: 'var(--font-manrope), sans-serif' }}
              >
                <GraduationCap className="h-5 w-5 text-[#1D4ED8]" />
                <span>Education</span>
              </h2>
              {(about.education || []).map((edu: any) => (
                <div key={edu.degree} className="border border-[#E5E7EB] bg-[#F8F7F4] p-5 space-y-1">
                  <span className="font-mono text-xs text-[#1D4ED8]">{edu.period}</span>
                  <h3 className="text-sm font-bold text-[#141414]">{edu.degree}</h3>
                  <p className="text-xs text-[#6B7280]">{edu.institution}</p>
                </div>
              ))}
            </div>

            <div className="border border-[#E5E7EB] p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#141414]">Technical Proficiencies</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((s: any) => (
                  <span
                    key={s.name}
                    className="border border-[#E5E7EB] bg-[#F8F7F4] px-2.5 py-1 text-xs font-medium text-[#141414]"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prominent Certifications */}
      <section className="border-y border-[#E5E7EB] bg-[#F8F7F4] py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#1D4ED8]">
                Credentials
              </p>
              <h2
                className="mt-1 text-3xl text-[#141414]"
                style={{ fontFamily: 'var(--font-dm-serif), serif' }}
              >
                Verified Certifications
              </h2>
            </div>
            <Link href="/certifications" className="text-xs font-semibold text-[#1D4ED8] hover:underline">
              Open Full Certifications Directory →
            </Link>
          </div>
          <CertificationsGrid certificates={certificates} />
        </div>
      </section>

      {/* Editorial Project Case Studies + Achievements */}
      <section id="projects" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            className="text-3xl text-[#141414]"
            style={{ fontFamily: 'var(--font-dm-serif), serif' }}
          >
            Selected Case Studies
          </h2>
          <Link href="/portfolio" className="text-xs font-semibold text-[#1D4ED8] hover:underline">
            All Projects →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.slice(0, 4).map((p: any) => (
            <Link
              key={p.slug}
              href={`/portfolio/${p.slug}`}
              className="group grid border border-[#E5E7EB] bg-white sm:grid-cols-5 hover:border-[#141414] transition"
            >
              <div className="sm:col-span-2 bg-[#F8F7F4]">
                <img
                  src={p.coverImageUrl || '/images/projects/project-1-thumb.png'}
                  alt={p.title}
                  className="h-full w-full object-cover min-h-[150px]"
                />
              </div>
              <div className="p-5 sm:col-span-3 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#1D4ED8]">
                    {p.category}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-[#141414]">{p.title}</h3>
                  <p className="mt-1.5 text-xs text-[#6B7280]">{p.summary}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#141414]">
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="border border-[#E5E7EB] p-6 space-y-3">
          <h3 className="flex items-center gap-2 text-base font-bold text-[#141414]">
            <Award className="h-4 w-4 text-[#1D4ED8]" />
            <span>Achievements &amp; Honors</span>
          </h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {achievements.map((a: any) => (
              <div key={a.title} className="border-l-2 border-[#1D4ED8] pl-3.5">
                <span className="font-mono text-[10px] text-[#6B7280]">{a.date}</span>
                <p className="text-sm font-semibold text-[#141414]">{a.title}</p>
                <p className="text-xs text-[#6B7280]">{a.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProfessionalFooter ownerName={home.fullName} email={settings.contactEmail} />
    </div>
  );
}
