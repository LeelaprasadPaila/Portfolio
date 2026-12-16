'use client';

import { useMemo, useState } from 'react';
import { Award, ExternalLink, Search, X, Lock, ShieldCheck } from 'lucide-react';

export interface CertItem {
  _id?: string;
  title: string;
  issuer: string;
  issueDate?: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  imageUrl?: string;
  isPrivate?: boolean;
  description?: string;
  category?: string;
}

export function CertificationsGrid({ certificates }: { certificates: CertItem[] }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [previewCert, setPreviewCert] = useState<CertItem | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(certificates.map((c) => c.category || 'General')))],
    [certificates]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return certificates.filter((c) => {
      if (category !== 'All' && (c.category || 'General') !== category) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        (c.credentialId || '').toLowerCase().includes(q)
      );
    });
  }, [certificates, category, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'theme-btn-primary'
                  : 'border border-theme-border bg-theme-surface text-theme-muted hover:text-theme-text'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-theme-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search certificates..."
            className="w-full rounded-xl border border-theme-border bg-theme-surface py-2 pl-9 pr-3 text-xs text-theme-text focus:border-theme-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((cert) => (
          <div key={cert.title + cert.issuer} className="theme-card flex flex-col overflow-hidden">
            {cert.imageUrl && !cert.isPrivate ? (
              <button
                type="button"
                onClick={() => setPreviewCert(cert)}
                className="group aspect-[16/10] w-full overflow-hidden bg-theme-surface-2 text-left"
              >
                <img
                  src={cert.imageUrl}
                  alt={cert.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </button>
            ) : (
              <div className="flex aspect-[16/10] w-full items-center justify-center bg-theme-surface-2 text-theme-primary/70">
                {cert.isPrivate ? (
                  <div className="flex flex-col items-center gap-1.5 text-xs text-theme-muted">
                    <Lock className="h-6 w-6" />
                    <span>Protected Credential</span>
                  </div>
                ) : (
                  <Award className="h-10 w-10" />
                )}
              </div>
            )}

            <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-theme-primary">
                  <span>{cert.category || 'Credential'}</span>
                  <span className="text-theme-muted">
                    {cert.issueDate}
                    {cert.expirationDate ? ` – ${cert.expirationDate}` : ''}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-theme-text">{cert.title}</h3>
                <p className="text-xs font-medium text-theme-muted">{cert.issuer}</p>
                {cert.credentialId && (
                  <p className="font-mono text-[11px] text-theme-muted">
                    ID: {cert.credentialId}
                  </p>
                )}
                {cert.description && (
                  <p className="pt-1 text-xs leading-relaxed text-theme-muted">
                    {cert.description}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-theme-border pt-3 text-xs font-semibold">
                {cert.imageUrl && !cert.isPrivate ? (
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="text-theme-primary hover:underline"
                  >
                    Preview Image
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1 text-theme-muted">
                    <ShieldCheck className="h-3.5 w-3.5 text-theme-primary" />
                    Verified Record
                  </span>
                )}

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-theme-primary hover:underline"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Certificate Image Lightbox Viewer */}
      {previewCert && previewCert.imageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="relative max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b101b] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewCert(null)}
              className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white hover:bg-black"
              aria-label="Close certificate preview"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={previewCert.imageUrl}
              alt={previewCert.title}
              className="max-h-[78vh] w-full object-contain bg-black"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <h4 className="font-display text-base font-bold">{previewCert.title}</h4>
                <p className="text-xs text-slate-300">
                  {previewCert.issuer} {previewCert.issueDate ? `· ${previewCert.issueDate}` : ''}
                </p>
              </div>
              {previewCert.credentialUrl && (
                <a
                  href={previewCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-1.5 text-xs font-bold text-slate-950"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
