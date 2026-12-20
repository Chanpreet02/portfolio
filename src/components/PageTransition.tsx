import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useEffects } from '../context/EffectsContext';

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { effectsEnabled, prefersReducedMotion } = useEffects();
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!effectsEnabled || prefersReducedMotion || !wrapRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform' }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, [effectsEnabled, prefersReducedMotion]);

  return <div ref={wrapRef}>{children}</div>;
};
