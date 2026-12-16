'use client';

import { useEffect, useRef } from 'react';

export function ParallaxOrbs() {
  const glow1Ref = useRef<HTMLDivElement>(null);
  const glow2Ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768 || rafRef.current !== null) return;
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        if (glow1Ref.current) {
          glow1Ref.current.style.transform = `translate3d(${x * 40}px, ${y * 40}px, 0)`;
        }
        if (glow2Ref.current) {
          glow2Ref.current.style.transform = `translate3d(${x * -28}px, ${y * -28}px, 0)`;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Mouse-tracked ambient glows */}
      <div
        ref={glow1Ref}
        className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#00F2FF]/15 blur-3xl transition-transform duration-150 ease-out"
      />
      <div
        ref={glow2Ref}
        className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#8B5CF6]/15 blur-3xl transition-transform duration-150 ease-out"
      />

      {/* Decorative orbital rings */}
      <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00F2FF]/10" />
      <div className="absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8B5CF6]/10" />
    </div>
  );
}
