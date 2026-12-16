'use client';

import Link from 'next/link';
import { useExperienceTransition } from '@/components/transitions/ExperienceTransitionController';

export function BusinessFooter({
  ownerName,
  email,
}: {
  ownerName: string;
  email: string;
}) {
  const { navigateToUniverse } = useExperienceTransition();

  return (
    <footer className="border-t border-[#00F2FF]/20 bg-[#03050A] text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p
            className="text-sm font-bold text-white"
            style={{ fontFamily: 'var(--font-sora), sans-serif' }}
          >
            {ownerName} · AI &amp; Engineering Studio
          </p>
          <a href={`mailto:${email}`} className="font-mono text-xs text-[#00F2FF] hover:underline">
            {email}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-xs">
          <Link href="/portfolio" className="text-slate-400 hover:text-white">
            PORTFOLIO
          </Link>
          <Link href="/contact" className="text-slate-400 hover:text-white">
            COLLABORATE
          </Link>
          <button
            type="button"
            onClick={() => navigateToUniverse('central', '/')}
            className="rounded-lg border border-[#00F2FF]/35 bg-[#00F2FF]/10 px-3.5 py-1.5 text-[#00F2FF] hover:bg-[#00F2FF]/20"
          >
            CENTRAL GATEWAY →
          </button>
        </div>
      </div>
    </footer>
  );
}
