'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Briefcase, Code2, Compass } from 'lucide-react';
import { EXPERIENCE_ORDER, EXPERIENCE_REGISTRY, type ExperienceId } from '@/experiences/experienceRegistry';
import { setVisitorExperienceCookie } from '@/lib/experienceCookie';

const EXP_ICONS: Record<ExperienceId, React.ComponentType<{ className?: string }>> = {
  personal: Heart,
  professional: Briefcase,
  business: Code2,
  travel: Compass,
};

export function ExperienceSelectorCards({
  defaultExperience = 'personal',
  availableExperiences = EXPERIENCE_ORDER,
}: {
  defaultExperience?: ExperienceId;
  availableExperiences?: string[];
}) {
  const router = useRouter();

  const openExperience = (id: ExperienceId) => {
    setVisitorExperienceCookie(id);
    router.push(EXPERIENCE_REGISTRY[id].route);
  };

  const visibleIds = EXPERIENCE_ORDER.filter((id) => availableExperiences.includes(id));

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {visibleIds.map((id, idx) => {
        const spec = EXPERIENCE_REGISTRY[id];
        const Icon = EXP_ICONS[id];
        const isDefault = id === defaultExperience;

        return (
          <motion.button
            key={id}
            type="button"
            onClick={() => openExperience(id)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            whileHover={{ y: -4 }}
            className="theme-card group flex flex-col overflow-hidden text-left"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-theme-surface-2">
              <img
                src={spec.cardImage}
                alt={`${spec.title} experience`}
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
              />
              <div className="absolute left-3 top-3 flex items-center gap-2">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white shadow"
                  style={{ backgroundColor: spec.accentHex }}
                >
                  <Icon className="h-4 w-4" />
                </span>
                {isDefault && (
                  <span className="rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
                    Default
                  </span>
                )}
              </div>
              <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-widest text-white/85">
                {spec.audience}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h3 className="font-display text-xl font-bold text-theme-text group-hover:text-theme-primary transition">
                  {spec.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-theme-primary">{spec.subtitle}</p>
                <p className="mt-2 text-xs leading-relaxed text-theme-muted">{spec.description}</p>
              </div>

              <div className="mt-5 flex items-center gap-1.5 border-t border-theme-border pt-3 text-xs font-bold text-theme-primary">
                <span>Enter {spec.title}</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
