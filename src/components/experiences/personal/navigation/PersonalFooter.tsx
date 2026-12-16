'use client';

import { ArrowUp } from 'lucide-react';
import { useExperienceTransition } from '@/components/transitions/ExperienceTransitionController';

export function PersonalFooter({
  ownerName,
  profileImageUrl,
  socials,
}: {
  ownerName: string;
  profileImageUrl: string;
  socials: Array<{ platform: string; url: string }>;
}) {
  const { navigateToUniverse } = useExperienceTransition();

  return (
    <footer className="border-t border-white/10 bg-[#120722] text-[#FFF8F0]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col items-center text-center space-y-5">
          <img
            src={profileImageUrl || '/images/Portfolio_image.png'}
            alt={ownerName}
            className="h-16 w-16 rounded-full border-2 border-[#FF3E9D] object-cover object-top"
          />
          <p
            className="text-2xl italic text-[#FFF8F0]"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            &ldquo;Stay curious, chase sunrises, and build things that matter.&rdquo;
          </p>
          <p
            className="text-lg font-semibold tracking-wide text-[#FF7A45]"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            — {ownerName}
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {socials.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-[#C4B5FD] hover:border-[#FF3E9D] hover:text-white transition"
              >
                {s.platform}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 pt-6">
            <button
              type="button"
              onClick={() => navigateToUniverse('central', '/')}
              className="rounded-full border border-white/15 px-4 py-2 text-xs text-purple-200 hover:bg-white/10"
            >
              Back to Central Gateway
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF3E9D] to-[#FF7A45] px-4 py-2 text-xs font-bold text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
