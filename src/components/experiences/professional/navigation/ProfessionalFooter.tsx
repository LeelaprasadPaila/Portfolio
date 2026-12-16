'use client';

import Link from 'next/link';
import { useExperienceTransition } from '@/components/transitions/ExperienceTransitionController';

export function ProfessionalFooter({
  ownerName,
  email,
}: {
  ownerName: string;
  email: string;
}) {
  const { navigateToUniverse } = useExperienceTransition();

  return (
    <footer className="border-t border-[#E5E7EB] bg-[#F8F7F4] text-[#141414]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p
            className="text-sm font-semibold"
            style={{ fontFamily: 'var(--font-manrope), sans-serif' }}
          >
            {ownerName}
          </p>
          <a href={`mailto:${email}`} className="text-xs text-[#1D4ED8] hover:underline">
            {email}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#6B7280]">
          <Link href="/resume" className="hover:text-[#141414]">
            Resume / CV
          </Link>
          <Link href="/certifications" className="hover:text-[#141414]">
            Certifications
          </Link>
          <Link href="/contact" className="hover:text-[#141414]">
            Contact
          </Link>
          <button
            type="button"
            onClick={() => navigateToUniverse('central', '/')}
            className="font-semibold text-[#141414] hover:text-[#1D4ED8]"
          >
            Central Gateway →
          </button>
        </div>
      </div>
    </footer>
  );
}
