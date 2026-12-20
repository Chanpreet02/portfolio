import React, { useEffect, useState } from 'react';
import { siteContent } from '../data/content';
import { useEffects } from '../context/EffectsContext';
import { DebugBot } from './DebugBot';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const { prefersReducedMotion, isMobileViewport } = useEffects();
  const [progress, setProgress] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    // Keep preloader fast: max ~1.5s desktop, ~0.8s mobile, instant on reduced-motion
    if (prefersReducedMotion) {
      setProgress(100);
      const t = window.setTimeout(onComplete, 180);
      return () => window.clearTimeout(t);
    }

    const totalMs = isMobileViewport ? 850 : 1550;
    const start = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / totalMs);
      // Ease out cubic for snappy counter
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setIsLeaving(true);
        window.setTimeout(onComplete, 320);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isMobileViewport, onComplete, prefersReducedMotion]);

  const handleSkip = () => {
    setIsLeaving(true);
    window.setTimeout(onComplete, 200);
  };

  return (
    <div
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg-primary px-6 transition-all duration-300 ${
        isLeaving ? 'opacity-0 pointer-events-none scale-[1.02]' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6 text-center">
        <DebugBot compact showStatusChip={false} wakingProgress={progress} />

        <div className="space-y-2">
          <p className="font-mono text-xs sm:text-sm tracking-wider uppercase text-accent">
            {siteContent.preloader.label}
          </p>
          <p className="font-display text-4xl sm:text-5xl font-bold tabular-nums text-text-primary">
            {progress}%
          </p>
        </div>

        <div className="h-1 w-56 overflow-hidden rounded-full bg-bg-elevated border border-borderc">
          <div
            className="h-full bg-accent transition-transform duration-75 origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="mt-2 rounded-full border border-borderc px-4 py-1.5 text-xs font-mono text-text-muted hover:text-text-primary hover:border-accent/50 transition-colors"
        >
          {siteContent.preloader.skipLabel}
        </button>
      </div>
    </div>
  );
};
