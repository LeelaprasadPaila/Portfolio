'use client';

import { motion } from 'framer-motion';
import { MapPin, Sparkles } from 'lucide-react';
import { ExperienceSelectorCards } from './ExperienceSelectorCards';
import type { ExperienceId } from '@/experiences/experienceRegistry';

interface AnimatedLandingHubProps {
  fullName: string;
  tagline: string;
  currentRole: string;
  location: string;
  profileImageUrl: string;
  defaultExperience: ExperienceId;
  availableExperiences: string[];
}

export function AnimatedLandingHub({
  fullName,
  tagline,
  currentRole,
  location,
  profileImageUrl,
  defaultExperience,
  availableExperiences,
}: AnimatedLandingHubProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Subtle animated ambient aura */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-theme-primary/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20 space-y-14">
        {/* Clean Minimal Animated Identity Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center space-y-5"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="relative"
          >
            <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-theme-primary/40 bg-theme-surface p-1 shadow-lg sm:h-28 sm:w-28">
              <img
                src={profileImageUrl || '/images/profile.png'}
                alt={fullName}
                className="h-full w-full rounded-full object-cover object-top"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="inline-flex items-center gap-2 rounded-full border border-theme-border bg-theme-surface px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-theme-primary"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{currentRole}</span>
            <span className="text-theme-muted">·</span>
            <span className="inline-flex items-center gap-1 text-theme-muted">
              <MapPin className="h-3 w-3" />
              {location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="font-display text-4xl font-bold tracking-tight text-theme-text sm:text-6xl leading-[1.05]"
          >
            {fullName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="max-w-xl text-base text-theme-muted sm:text-lg"
          >
            {tagline}
          </motion.p>
        </motion.div>

        {/* Four Experience Selection Cards */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="space-y-5"
        >
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-theme-primary">
              Select Your Experience
            </span>
          </div>
          <ExperienceSelectorCards
            defaultExperience={defaultExperience}
            availableExperiences={availableExperiences}
          />
        </motion.div>
      </div>
    </section>
  );
}
