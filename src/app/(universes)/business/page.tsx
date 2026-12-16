import Link from 'next/link';
import { Cpu, Layers, Code2, ArrowRight, Quote, CheckCircle2, Sparkles } from 'lucide-react';
import { getHomeData, getPublishedProjects, getPublishedTestimonials, getSiteSettings } from '@/services/cmsData';
import { BusinessHeader } from '@/components/experiences/business/navigation/BusinessHeader';
import { BusinessFooter } from '@/components/experiences/business/navigation/BusinessFooter';
import { NeuralCanvas3D } from '@/components/themes/parallax3d/NeuralCanvas3D';
import { ParallaxOrbs } from '@/components/themes/parallax3d/ParallaxOrbs';

export const dynamic = 'force-dynamic';

const SERVICES = [
  {
    icon: Cpu,
    title: 'AI & LLM Automation',
    desc: 'Production RAG pipelines, document synthesis, computer vision inference, and custom AI agents.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Web Platforms',
    desc: 'High-performance Next.js, React, FastAPI, Node.js, and MongoDB products built for scale.',
  },
  {
    icon: Code2,
    title: 'Systems Architecture',
    desc: 'API design, ERP/workflow automation, cloud readiness, and technical advisory.',
  },
];

const PROCESS = [
  { step: '01', title: 'Discovery & Spec', desc: 'Define business KPIs, data flow, and system boundaries.' },
  { step: '02', title: 'Architecture', desc: 'Design schemas, APIs, and resilient UI foundations.' },
  { step: '03', title: 'Engineering Sprint', desc: 'Ship tested, validated, type-safe increments.' },
  { step: '04', title: 'Scale & Monitor', desc: 'Deploy with observability, security, and speed.' },
];

export default async function BusinessUniversePage() {
  const [homeData, testimonials, settings, bizProjects] = await Promise.all([
    getHomeData(),
    getPublishedTestimonials(),
    getSiteSettings(),
    getPublishedProjects('business'),
  ]);
  const { home, skills } = homeData;
  const projects = bizProjects;

  return (
    <div
      data-theme="dark-futuristic"
      data-mode="dark"
      className="relative min-h-screen bg-[#05070E] text-white"
      style={{ fontFamily: 'var(--font-inter), sans-serif' }}
    >
      <NeuralCanvas3D />
      <div className="relative z-10">
        <BusinessHeader ownerName={home.fullName} />

        {/* Futuristic Studio Hero */}
        <section className="relative overflow-hidden border-b border-[#00F2FF]/15">
          <ParallaxOrbs />
          <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00F2FF]/35 bg-[#00F2FF]/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.22em] text-[#00F2FF]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Technical Studio · AI &amp; Full-Stack</span>
              </div>

              <h1
                className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.03]"
                style={{ fontFamily: 'var(--font-sora), sans-serif' }}
              >
                Engineering{' '}
                <span className="bg-gradient-to-r from-[#00F2FF] via-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
                  Next-Gen
                </span>{' '}
                Digital Products.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Partner with {home.fullName} to architect intelligent AI workflows, high-craft web
                platforms, and scalable backend infrastructure.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#00F2FF] px-6 py-3 text-sm font-bold text-[#05070E] shadow-[0_0_25px_rgba(0,242,255,0.35)] hover:bg-cyan-300 transition"
                >
                  <span>Start a Collaboration</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0B1120]/80 px-6 py-3 text-sm font-semibold text-white hover:border-[#00F2FF] transition"
                >
                  <span>Inspect All Projects</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 space-y-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#00F2FF]">
              Capabilities
            </span>
            <h2
              className="mt-1 text-3xl font-bold text-white"
              style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
            >
              Services &amp; Solutions
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className="group rounded-2xl border border-white/10 bg-[#0B1120]/85 p-6 backdrop-blur-xl hover:border-[#00F2FF]/45 hover:shadow-[0_0_30px_rgba(0,242,255,0.12)] transition"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#00F2FF]/30 bg-[#00F2FF]/10 text-[#00F2FF]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3
                    className="mt-4 text-xl font-bold text-white"
                    style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
                  >
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{svc.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Case Studies */}
        <section id="case-studies" className="border-y border-[#00F2FF]/15 bg-[#0B1120]/50 py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#00F2FF]">
                  Case Studies
                </span>
                <h2
                  className="mt-1 text-3xl font-bold text-white"
                  style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
                >
                  Featured Technical Builds
                </h2>
              </div>
              <Link href="/portfolio" className="font-mono text-xs text-[#00F2FF] hover:underline">
                VIEW ALL →
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {projects.slice(0, 4).map((p: any) => (
                <Link
                  key={p.slug}
                  href={`/portfolio/${p.slug}`}
                  className="group grid overflow-hidden rounded-2xl border border-white/10 bg-[#05070E]/90 sm:grid-cols-5 hover:border-[#00F2FF]/50 transition"
                >
                  <div className="sm:col-span-2 bg-[#0B1120]">
                    <img
                      src={p.coverImageUrl || '/images/projects/project-1-thumb.png'}
                      alt={p.title}
                      className="h-full w-full object-cover min-h-[160px] transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 sm:col-span-3 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#00F2FF]">
                        {p.category}
                      </span>
                      <h3
                        className="mt-1 text-lg font-bold text-white"
                        style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
                      >
                        {p.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-400">{p.summary}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#00F2FF]">
                      <span>INSPECT BUILD</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Process + Testimonials + Stack */}
        <section id="process" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 space-y-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#0B1120]/80 p-5 space-y-2"
              >
                <span className="font-mono text-xs text-[#00F2FF]">PHASE {item.step}</span>
                <h3 className="font-bold text-base text-white">{item.title}</h3>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/10 bg-[#0B1120]/80 p-6 lg:col-span-7 space-y-4">
              <h3 className="text-lg font-bold text-white">Partner Testimonials</h3>
              {testimonials.map((t: any) => (
                <div
                  key={t.authorName + t.quote}
                  className="rounded-xl border border-[#00F2FF]/15 bg-[#05070E]/70 p-4 space-y-2"
                >
                  <Quote className="h-4 w-4 text-[#00F2FF]" />
                  <p className="text-xs italic text-slate-200">&ldquo;{t.quote}&rdquo;</p>
                  <p className="font-mono text-[11px] text-slate-400">
                    {t.authorName} · {t.authorRole}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#00F2FF]/25 bg-[#0B1120]/90 p-6 lg:col-span-5 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-white">Technology Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s: any) => (
                    <span
                      key={s.name}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#05070E] px-3 py-1 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="h-3 w-3 text-[#00F2FF]" />
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00F2FF] to-[#3B82F6] px-5 py-3 text-sm font-bold text-[#05070E]"
              >
                <span>Schedule Collaboration</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <BusinessFooter ownerName={home.fullName} email={settings.contactEmail} />
      </div>
    </div>
  );
}
