'use client';

import Link from 'next/link';
import { useExperienceTransition } from '@/components/transitions/ExperienceTransitionController';

export function TravelFooter({ ownerName }: { ownerName: string }) {
  const { navigateToUniverse } = useExperienceTransition();

  return (
    <footer className="border-t border-white/10 bg-[#050712] text-zinc-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p
            className="text-2xl italic font-semibold text-white"
            style={{ fontFamily: 'var(--font-cormorant), serif' }}
          >
            {ownerName} · Beyond Boundaries
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Destinations, mountain trails, and visual dispatches.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <Link href="/adventures" className="text-zinc-300 hover:text-[#FF6B4A]">
            Adventures
          </Link>
          <Link href="/gallery" className="text-zinc-300 hover:text-[#FF6B4A]">
            Photography
          </Link>
          <Link href="/contact" className="text-zinc-300 hover:text-[#FF6B4A]">
            Collaborations
          </Link>
          <button
            type="button"
            onClick={() => navigateToUniverse('central', '/')}
            className="rounded-full bg-gradient-to-r from-[#FF6B4A] to-[#D946EF] px-4 py-2 font-semibold text-white"
          >
            Central Gateway →
          </button>
        </div>
      </div>
    </footer>
  );
}
