import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export type ThemeMode = 'dark' | 'light';
export type BotSection = 'hero' | 'projects' | 'experience' | 'contact';

interface EffectsContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  effectsEnabled: boolean;
  toggleEffects: () => void;
  prefersReducedMotion: boolean;
  isTouchDevice: boolean;
  isMobileViewport: boolean;
  botSection: BotSection;
  setBotSection: (section: BotSection) => void;
  botStatusLabel: string;
  scrollToTarget: (target: string | number) => void;
}

const EffectsContext = createContext<EffectsContextValue | null>(null);

const THEME_STORAGE_KEY = 'chanpreet_theme_v1';
const EFFECTS_STORAGE_KEY = 'chanpreet_effects_v1';

export const EffectsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [effectsEnabled, setEffectsEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    const saved = window.localStorage.getItem(EFFECTS_STORAGE_KEY);
    return saved === null ? true : saved === 'true';
  });

  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(false);
  const [botSection, setBotSection] = useState<BotSection>('hero');

  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#070A0F' : '#F6F8FB');
    }
  }, [theme]);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');
    const updateEnv = () => {
      setPrefersReducedMotion(motionQuery.matches);
      if (motionQuery.matches) {
        setEffectsEnabled(false);
      }
      setIsTouchDevice(pointerQuery.matches || 'ontouchstart' in window);
      setIsMobileViewport(window.innerWidth < 768);
    };

    updateEnv();
    motionQuery.addEventListener('change', updateEnv);
    pointerQuery.addEventListener('change', updateEnv);
    window.addEventListener('resize', updateEnv);

    return () => {
      motionQuery.removeEventListener('change', updateEnv);
      pointerQuery.removeEventListener('change', updateEnv);
      window.removeEventListener('resize', updateEnv);
    };
  }, []);

  useEffect(() => {
    if (!effectsEnabled) {
      document.documentElement.classList.add('effects-paused');
    } else {
      document.documentElement.classList.remove('effects-paused');
    }
  }, [effectsEnabled]);

  useEffect(() => {
    if (!effectsEnabled || prefersReducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [effectsEnabled, prefersReducedMotion]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleEffects = () => {
    setEffectsEnabled((prev) => {
      const next = !prev;
      window.localStorage.setItem(EFFECTS_STORAGE_KEY, String(next));
      return next;
    });
  };

  const scrollToTarget = (target: string | number) => {
    if (lenisRef.current && effectsEnabled && !prefersReducedMotion) {
      lenisRef.current.scrollTo(target, { offset: -72 });
      return;
    }

    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      return;
    }

    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const botStatusLabel = siteContent.bot.statuses[botSection];

  return (
    <EffectsContext.Provider
      value={{
        theme,
        toggleTheme,
        effectsEnabled,
        toggleEffects,
        prefersReducedMotion,
        isTouchDevice,
        isMobileViewport,
        botSection,
        setBotSection,
        botStatusLabel,
        scrollToTarget,
      }}
    >
      {children}
    </EffectsContext.Provider>
  );
};

export function useEffects() {
  const ctx = useContext(EffectsContext);
  if (!ctx) {
    throw new Error('useEffects must be used within EffectsProvider');
  }
  return ctx;
}
