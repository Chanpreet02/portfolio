import React, { useEffect, useRef, useState } from 'react';
import { siteContent } from '../data/content';
import { useEffects } from '../context/EffectsContext';

interface DebugBotProps {
  compact?: boolean;
  showStatusChip?: boolean;
  wakingProgress?: number; // 0..100 used in preloader
  className?: string;
}

export const DebugBot: React.FC<DebugBotProps> = ({
  compact = false,
  showStatusChip = true,
  wakingProgress,
  className = '',
}) => {
  const { effectsEnabled, prefersReducedMotion, isTouchDevice, botStatusLabel } = useEffects();
  const botRef = useRef<HTMLButtonElement | null>(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);
  const [jokeIndex, setJokeIndex] = useState<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  // Desktop cursor eye-tracking & touch/idle drift
  useEffect(() => {
    if (wakingProgress !== undefined || prefersReducedMotion) return;

    if (!isTouchDevice && effectsEnabled) {
      let rafId = 0;
      let targetX = 0;
      let targetY = 0;

      const handleMouseMove = (e: MouseEvent) => {
        const el = botRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const angle = Math.atan2(dy, dx);
        const dist = Math.min(Math.hypot(dx, dy) / 38, 4.2);
        targetX = Math.cos(angle) * dist;
        targetY = Math.sin(angle) * dist;
      };

      const animate = () => {
        setPupilOffset((prev) => ({
          x: prev.x + (targetX - prev.x) * 0.2,
          y: prev.y + (targetY - prev.y) * 0.2,
        }));
        rafId = requestAnimationFrame(animate);
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      rafId = requestAnimationFrame(animate);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(rafId);
      };
    }

    // Gentle autonomous drift on touch devices or when desktop tracking is paused
    let start = performance.now();
    let rafId = 0;
    const drift = (now: number) => {
      const t = (now - start) / 1000;
      setPupilOffset({
        x: Math.sin(t * 0.9) * 2.5,
        y: Math.cos(t * 0.65) * 1.4,
      });
      rafId = requestAnimationFrame(drift);
    };
    rafId = requestAnimationFrame(drift);
    return () => cancelAnimationFrame(rafId);
  }, [effectsEnabled, isTouchDevice, prefersReducedMotion, wakingProgress]);

  // Occasional natural blink
  useEffect(() => {
    if (wakingProgress !== undefined || prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 150);
    }, 4400);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, wakingProgress]);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, []);

  const handleClick = () => {
    if (wakingProgress !== undefined) return;
    setIsBlinking(true);
    setIsBouncing(true);
    window.setTimeout(() => setIsBlinking(false), 160);
    window.setTimeout(() => setIsBouncing(false), 380);

    setJokeIndex((prev) => {
      const next = prev === null ? 0 : (prev + 1) % siteContent.bot.jokes.length;
      return next;
    });

    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => {
      setJokeIndex(null);
    }, 4500);
  };

  const sizeClass = compact ? 'w-16 h-16' : 'w-24 h-24 sm:w-28 sm:h-28';
  const eyeScaleY =
    wakingProgress !== undefined
      ? Math.max(0.12, Math.min(1, wakingProgress / 85))
      : isBlinking
        ? 0.12
        : 1;

  return (
    <div className={`relative inline-flex flex-col items-center gap-2.5 ${className}`}>
      {/* Speech bubble when clicked */}
      {jokeIndex !== null && (
        <div
          role="status"
          aria-live="polite"
          className="absolute -top-16 left-1/2 -translate-x-1/2 z-30 w-60 rounded-2xl border border-accent/35 bg-bg-elevated/95 px-3.5 py-2 text-xs font-mono text-text-primary shadow-xl backdrop-blur-md transition-all"
        >
          <span className="text-accent font-semibold mr-1">&gt;</span>
          {siteContent.bot.jokes[jokeIndex]}
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 border-r border-b border-accent/35 bg-bg-elevated" />
        </div>
      )}

      <button
        ref={botRef}
        type="button"
        onClick={handleClick}
        aria-label="Debug Bot mascot. Click for a developer joke."
        data-cursor="interactive"
        className={`group relative flex items-center justify-center rounded-3xl focus-visible:outline-accent transition-transform duration-300 ${
          isBouncing ? '-translate-y-2 scale-105' : 'hover:-translate-y-1'
        }`}
      >
        <svg
          viewBox="0 0 120 112"
          className={`${sizeClass} drop-shadow-[0_12px_28px_var(--accent-glow)]`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Antenna */}
          <line
            x1="60"
            y1="14"
            x2="60"
            y2="29"
            stroke="var(--accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle
            cx="60"
            cy="11"
            r="5.5"
            fill="var(--secondary)"
            className={!prefersReducedMotion ? 'animate-pulse' : ''}
          />

          {/* Side ears / debug probes */}
          <rect
            x="10"
            y="50"
            width="9"
            height="22"
            rx="4.5"
            fill="var(--bg-elevated)"
            stroke="var(--accent)"
            strokeWidth="2.5"
          />
          <rect
            x="101"
            y="50"
            width="9"
            height="22"
            rx="4.5"
            fill="var(--bg-elevated)"
            stroke="var(--accent)"
            strokeWidth="2.5"
          />

          {/* Rounded friendly body */}
          <rect
            x="19"
            y="29"
            width="82"
            height="68"
            rx="30"
            fill="var(--bg-elevated)"
            stroke="var(--accent)"
            strokeWidth="3"
          />

          {/* Inner dark visor */}
          <rect
            x="30"
            y="41"
            width="60"
            height="34"
            rx="16"
            fill="var(--bg-primary)"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
          />

          {/* Left Eye */}
          <g transform={`translate(46, 58) scale(1, ${eyeScaleY})`}>
            <circle cx="0" cy="0" r="8.5" fill="var(--accent)" fillOpacity="0.2" />
            <circle
              cx={pupilOffset.x}
              cy={pupilOffset.y}
              r="5.5"
              fill="var(--accent)"
            />
            <circle
              cx={pupilOffset.x + 1.8}
              cy={pupilOffset.y - 1.8}
              r="1.8"
              fill="var(--bg-primary)"
            />
          </g>

          {/* Right Eye */}
          <g transform={`translate(74, 58) scale(1, ${eyeScaleY})`}>
            <circle cx="0" cy="0" r="8.5" fill="var(--accent)" fillOpacity="0.2" />
            <circle
              cx={pupilOffset.x}
              cy={pupilOffset.y}
              r="5.5"
              fill="var(--accent)"
            />
            <circle
              cx={pupilOffset.x + 1.8}
              cy={pupilOffset.y - 1.8}
              r="1.8"
              fill="var(--bg-primary)"
            />
          </g>

          {/* Friendly subtle smile */}
          <path
            d="M49 84C53 88 67 88 71 84"
            stroke="var(--accent)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {showStatusChip && (
        <div className="inline-flex items-center gap-2 rounded-full border border-borderc bg-bg-elevated/90 px-3 py-1 text-xs font-mono text-text-secondary backdrop-blur-md shadow-sm">
          <span
            className={`h-2 w-2 rounded-full bg-accent ${
              effectsEnabled && !prefersReducedMotion ? 'animate-pulse' : ''
            }`}
          />
          <span>{botStatusLabel}</span>
        </div>
      )}
    </div>
  );
};
