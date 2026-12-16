'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';

export type UniverseKey = 'central' | 'personal' | 'professional' | 'business' | 'travel';

interface TransitionContextValue {
  currentUniverse: UniverseKey;
  isTransitioning: boolean;
  navigateToUniverse: (target: UniverseKey, href: string) => void;
}

const TransitionContext = createContext<TransitionContextValue>({
  currentUniverse: 'central',
  isTransitioning: false,
  navigateToUniverse: () => {},
});

export function useExperienceTransition() {
  return useContext(TransitionContext);
}

function detectUniverse(pathname: string): UniverseKey {
  if (pathname.startsWith('/personal')) return 'personal';
  if (pathname.startsWith('/professional')) return 'professional';
  if (pathname.startsWith('/business')) return 'business';
  if (pathname.startsWith('/travel')) return 'travel';
  return 'central';
}

interface TransitionStyle {
  bg: string;
  accent: string;
  label: string;
  subtitle: string;
  clipInitial: string;
  clipAnimate: string;
}

function getDirectionalStyle(from: UniverseKey, to: UniverseKey): TransitionStyle {
  if (to === 'personal') {
    return {
      bg: 'linear-gradient(135deg, #1A0B2E 0%, #5B196A 50%, #FF7A45 100%)',
      accent: '#FF3E9D',
      label: 'PERSONAL UNIVERSE',
      subtitle: from === 'travel' ? 'Memories & Scrapbook Layers' : 'Entering Digital Diary',
      clipInitial: 'circle(0% at 50% 50%)',
      clipAnimate: 'circle(150% at 50% 50%)',
    };
  }
  if (to === 'professional') {
    return {
      bg: '#FFFFFF',
      accent: '#1D4ED8',
      label: 'PROFESSIONAL UNIVERSE',
      subtitle: from === 'personal' ? 'Distilling into Editorial Clarity' : 'Executive Portfolio',
      clipInitial: 'inset(0 100% 0 0)',
      clipAnimate: 'inset(0 0% 0 0)',
    };
  }
  if (to === 'business') {
    return {
      bg: 'linear-gradient(160deg, #05070E 0%, #0B1120 70%, #0E2A38 100%)',
      accent: '#00F2FF',
      label: 'BUSINESS UNIVERSE',
      subtitle: from === 'professional' ? 'Activating Neural Studio' : 'Engineering & Architecture',
      clipInitial: 'inset(100% 0 0 0)',
      clipAnimate: 'inset(0% 0 0 0)',
    };
  }
  if (to === 'travel') {
    return {
      bg: 'linear-gradient(135deg, #080B1A 0%, #1E113A 50%, #FF6B4A 100%)',
      accent: '#FF6B4A',
      label: 'TRAVEL UNIVERSE',
      subtitle: from === 'business' ? 'Dissolving Grid into Horizons' : 'Explore Beyond Boundaries',
      clipInitial: 'inset(0 0 0 100%)',
      clipAnimate: 'inset(0 0 0 0%)',
    };
  }
  return {
    bg: '#09090B',
    accent: '#E4E4E7',
    label: 'CENTRAL GATEWAY',
    subtitle: 'Returning to Identity Hub',
    clipInitial: 'opacity: 0',
    clipAnimate: 'opacity: 1',
  };
}

export function ExperienceTransitionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const currentUniverse = detectUniverse(pathname);
  const [transitionState, setTransitionState] = useState<{
    active: boolean;
    from: UniverseKey;
    to: UniverseKey;
  } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (currentUniverse !== 'central' && typeof window !== 'undefined') {
      window.localStorage.setItem('visitor_experience', currentUniverse);
      document.cookie = `exp_pref=${currentUniverse}; path=/; max-age=31536000; SameSite=Lax`;
    }
  }, [currentUniverse]);

  useEffect(() => {
    // Clear overlay shortly after route completes
    if (transitionState?.active) {
      const doneTimer = setTimeout(() => setTransitionState(null), 260);
      return () => clearTimeout(doneTimer);
    }
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const navigateToUniverse = useCallback(
    (target: UniverseKey, href: string) => {
      if (transitionState?.active) return;

      if (target !== 'central' && typeof window !== 'undefined') {
        window.localStorage.setItem('visitor_experience', target);
        document.cookie = `exp_pref=${target}; path=/; max-age=31536000; SameSite=Lax`;
      }

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;

      if (reducedMotion) {
        router.push(href);
        return;
      }

      setTransitionState({ active: true, from: currentUniverse, to: target });
      const delay = isMobile ? 220 : 380;

      timerRef.current = setTimeout(() => {
        router.push(href);
        // Safety fallback so overlay never blocks navigation even if route is unchanged
        setTimeout(() => setTransitionState(null), 450);
      }, delay);
    },
    [currentUniverse, router, transitionState?.active]
  );

  const style = transitionState
    ? getDirectionalStyle(transitionState.from, transitionState.to)
    : null;

  return (
    <TransitionContext.Provider
      value={{
        currentUniverse,
        isTransitioning: Boolean(transitionState?.active),
        navigateToUniverse,
      }}
    >
      {children}

      <AnimatePresence>
        {transitionState?.active && style && (
          <motion.div
            key={`${transitionState.from}-${transitionState.to}`}
            initial={
              transitionState.to === 'central'
                ? { opacity: 0 }
                : { clipPath: style.clipInitial, opacity: 1 }
            }
            animate={
              transitionState.to === 'central'
                ? { opacity: 1 }
                : { clipPath: style.clipAnimate, opacity: 1 }
            }
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: style.bg }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center pointer-events-auto select-none"
            aria-live="polite"
          >
            <div className="text-center space-y-2 px-6">
              <p
                className="font-mono text-xs uppercase tracking-[0.35em]"
                style={{ color: style.accent }}
              >
                {style.label}
              </p>
              <p
                className="text-sm font-medium"
                style={{
                  color: transitionState.to === 'professional' ? '#141414' : '#F8FAFC',
                }}
              >
                {style.subtitle}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}
