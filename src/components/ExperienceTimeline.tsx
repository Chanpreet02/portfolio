import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Calendar } from 'lucide-react';
import { siteContent } from '../data/content';
import { useEffects } from '../context/EffectsContext';

gsap.registerPlugin(ScrollTrigger);

const TimelineIllustration: React.FC<{ kind: 'mobile-ship' | 'figma-code' }> = ({ kind }) => {
  if (kind === 'mobile-ship') {
    return (
      <svg
        viewBox="0 0 64 64"
        className="h-12 w-12 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="16"
          y="6"
          width="32"
          height="52"
          rx="7"
          fill="var(--bg-primary)"
          stroke="var(--accent)"
          strokeWidth="2.2"
        />
        <rect x="26" y="10" width="12" height="2.5" rx="1.25" fill="var(--text-muted)" />
        <path
          d="M25 32L30 37L40 26"
          stroke="var(--accent)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="14" r="6" fill="var(--secondary)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      className="h-12 w-12 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="8"
        y="12"
        width="48"
        height="40"
        rx="7"
        fill="var(--bg-primary)"
        stroke="var(--accent)"
        strokeWidth="2.2"
      />
      <path
        d="M24 27L18 33L24 39"
        stroke="var(--secondary)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 27L46 33L40 39"
        stroke="var(--secondary)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="34"
        y1="24"
        x2="30"
        y2="42"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const ExperienceTimeline: React.FC = () => {
  const { effectsEnabled, prefersReducedMotion, setBotSection } = useEffects();
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setBotSection('experience');
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [setBotSection]);

  useEffect(() => {
    const el = sectionRef.current;
    const line = progressLineRef.current;
    if (!el || !line) return;

    if (prefersReducedMotion || !effectsEnabled) {
      line.style.transform = 'scaleY(1)';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: 0.5,
          },
        }
      );

      gsap.from('.exp-card', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [effectsEnabled, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-20 sm:py-28 border-t border-borderc"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            02 // Experience
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-text-primary leading-tight">
            Where I&apos;ve shipped production software.
          </h2>
        </div>

        {/* Scroll-driven timeline */}
        <div className="relative mt-14 pl-8 sm:pl-12">
          {/* Background track line */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-px bg-borderc"
          />
          {/* Scroll-drawn glowing line */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 origin-top bg-gradient-to-b from-accent via-accent to-warm will-change-transform"
          />

          <div className="space-y-10">
            {siteContent.experience.map((exp) => (
              <article
                key={exp.id}
                className="exp-card relative rounded-3xl border border-borderc bg-bg-elevated/75 p-6 sm:p-8 hover:border-accent/40 transition-colors"
              >
                {/* Node dot on timeline */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[26px] sm:-left-[38px] top-8 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg-primary shadow-[0_0_12px_var(--accent-glow)]"
                />

                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <TimelineIllustration kind={exp.illustration} />
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-accent">{exp.company}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs font-mono text-text-muted sm:text-right">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-borderc bg-bg-primary px-3 py-1">
                      <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-borderc bg-bg-primary px-3 py-1">
                      <MapPin className="h-3.5 w-3.5 text-warm" aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm sm:text-base text-text-secondary leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-text-secondary">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-borderc bg-bg-primary/70 px-3 py-1 text-xs font-mono text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
