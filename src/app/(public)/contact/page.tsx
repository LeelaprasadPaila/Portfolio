import { Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { getPublishedSocials, getSiteSettings } from '@/services/cmsData';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { ContactForm } from '@/components/contact/ContactForm';

export const dynamic = 'force-dynamic';

export default async function ContactPage() {
  const [settings, socials] = await Promise.all([getSiteSettings(), getPublishedSocials()]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <SectionHeader
        eyebrow="Contact"
        title="Let's Build & Explore Together"
        subtitle="Have a project, role, or collaboration in mind? Messages are saved directly to the CMS inbox."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="theme-card p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-theme-text">Direct Details</h3>
            <a
              href={`mailto:${settings.contactEmail}`}
              className="flex items-center gap-3 text-sm text-theme-primary hover:underline"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span>{settings.contactEmail}</span>
            </a>
            <div className="flex items-center gap-3 text-sm text-theme-muted">
              <MapPin className="h-4 w-4 shrink-0 text-theme-primary" />
              <span>Hyderabad / Vijayawada, India</span>
            </div>
          </div>

          <div className="theme-card p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-theme-text">Social Profiles</h3>
            <div className="space-y-2.5">
              {socials.map((s: any) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-theme-border bg-theme-surface-2/60 px-4 py-2.5 text-xs font-medium text-theme-text hover:border-theme-primary transition"
                >
                  <span>
                    {s.platform} · <span className="text-theme-muted">{s.username}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-theme-primary" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
