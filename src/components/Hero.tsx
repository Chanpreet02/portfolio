import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Mail, Smartphone } from 'lucide-react';
import { siteContent } from '../data/content';
import { useEffects } from '../context/EffectsContext';
import { DebugBot } from './DebugBot';
import { MagneticButton } from './MagneticButton';

const HeroCanvas = lazy(() => import('./HeroCanvas'));

export const Hero: React.FC = () => {
  const {
    theme,
    effectsEnabled,
    prefersReducedMotion,
    isMobileViewport,
    isTouchDevice,
    setBotSection,
    scrollToTarget,
  } = useEffects();

  const sectionRef = useRef<HTMLElement | null>(null);
  const titleWrapRef = useRef<HTMLHeadingElement | null>(null);
  const tiltCardRef = useRef<HTMLDivElement | null>(null);

  // Track section visibility for Debug Bot status
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setBotSection('hero');
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [setBotSection]);

  // GSAP split-text / staggered reveal
  useEffect(() => {
    if (prefersReducedMotion || !effectsEnabled) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-char', {
        yPercent: 115,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.025,
        delay: 0.1,
      });

      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.09,
        delay: 0.25,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [effectsEnabled, prefersReducedMotion]);

  // Subtle 3D tilt on desktop mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!effectsEnabled || prefersReducedMotion || isTouchDevice || isMobileViewport) return;
    const card = tiltCardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
    card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const handleMouseLeave = () => {
    if (!tiltCardRef.current) return;
    tiltCardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  };

  const show3DHero = effectsEnabled && !prefersReducedMotion && !isMobileViewport;
  const nameWords = siteContent.hero.name.split(' ');
  const orbitChips = siteContent.hero.orbitChips;

  return (
    <section
      ref={sectionRef}
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden py-14 sm:py-20"
    >
      {/* Soft ambient gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 h-80 w-80 rounded-full bg-warm/10 blur-[120px]"
      />

      {/* Lazy-loaded Three.js hero backdrop (desktop + Effects ON only) */}
      {show3DHero && (
        <Suspense fallback={null}>
          <HeroCanvas theme={theme} />
        </Suspense>
      )}

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left: Giant Typography & CTA */}
        <div className="lg:col-span-7 space-y-6">
          <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1.5 text-xs font-mono text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span>{siteContent.hero.eyebrow}</span>
          </div>

          <h1
            ref={titleWrapRef}
            className="font-display text-5xl font-bold tracking-tight text-text-primary sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[0.98]"
          >
            {nameWords.map((word, wIdx) => (
              <span key={word} className="inline-block mr-4 last:mr-0 reveal-mask">
                {word.split('').map((char, cIdx) => (
                  <span
                    key={`${wIdx}-${cIdx}`}
                    className="hero-char inline-block will-change-transform"
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="hero-stagger font-display text-xl sm:text-2xl font-semibold text-accent">
            {siteContent.hero.subtitle}
          </p>

          <p className="hero-stagger max-w-xl text-base sm:text-lg leading-relaxed text-text-secondary">
            {siteContent.hero.oneLiner}
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
            <MagneticButton>
              <a
                href={siteContent.hero.primaryCta.href}
                className="inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-[#070A0F] shadow-[0_12px_30px_var(--accent-glow)] hover:brightness-110 transition-all"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{siteContent.hero.primaryCta.label}</span>
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={siteContent.hero.secondaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#projects');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-borderc bg-bg-elevated/90 px-6 py-3.5 text-sm font-semibold text-text-primary hover:border-accent/60 transition-colors"
              >
                <span>{siteContent.hero.secondaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </a>
            </MagneticButton>
          </div>

          {/* Mobile note as requested */}
          <div className="hero-stagger flex items-center gap-2 pt-1 text-xs font-mono text-text-muted md:hidden">
            <Smartphone className="h-3.5 w-3.5 text-warm" aria-hidden="true" />
            <span>{siteContent.hero.mobileNote}</span>
          </div>
        </div>

        {/* Right: Debug Bot + Orbiting Tech Chips Ring */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div
            ref={tiltCardRef}
            className="hero-stagger relative flex h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] items-center justify-center transition-transform duration-300 ease-out will-change-transform"
          >
            {/* Orbit Guide Circles */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full border border-dashed border-accent/25"
            />
            <div
              aria-hidden="true"
              className="absolute inset-12 rounded-full border border-borderc"
            />

            {/* Orbiting Tech Chips */}
            <div className="orbit-ring absolute inset-0 pointer-events-none [--orbit-r:122px] sm:[--orbit-r:154px]">
              {orbitChips.map((chip, idx) => {
                const angle = (idx / orbitChips.length) * 360;
                return (
                  <div
                    key={chip}
                    className="absolute top-1/2 left-1/2"
                    style={{
                      transform: `rotate(${angle}deg) translate(var(--orbit-r)) rotate(-${angle}deg)`,
                    }}
                  >
                    <div className="orbit-chip-counter -translate-x-1/2 -translate-y-1/2">
                      <span className="inline-block rounded-full border border-borderc bg-bg-elevated/95 px-3 py-1 text-[11px] sm:text-xs font-mono font-medium text-text-primary shadow-md backdrop-blur-sm">
                        {chip}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Centerpiece Debug Bot */}
            <div className="relative z-20 flex flex-col items-center">
              <DebugBot />
              <span className="mt-1.5 text-[11px] font-mono text-text-muted">
                tap bot for a debug note
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
