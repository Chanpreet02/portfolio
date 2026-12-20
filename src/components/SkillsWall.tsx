import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent } from '../data/content';
import { useEffects } from '../context/EffectsContext';

gsap.registerPlugin(ScrollTrigger);

export const SkillsWall: React.FC = () => {
  const { effectsEnabled, prefersReducedMotion } = useEffects();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || !effectsEnabled || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.skill-group', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [effectsEnabled, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-20 sm:py-28 border-t border-borderc"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            03 // Skills &amp; Stack
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-text-primary leading-tight">
            Tools I reach for every day.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteContent.skills.map((group) => (
            <div
              key={group.id}
              className="skill-group rounded-3xl border border-borderc bg-bg-elevated/70 p-6 hover:border-accent/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-text-primary">
                  {group.category}
                </h3>
                <span className="h-2 w-2 rounded-full bg-accent" />
              </div>
              <p className="mt-1 text-xs text-text-muted">{group.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-borderc bg-bg-primary/80 px-3 py-1.5 text-xs font-mono font-medium text-text-primary hover:border-accent/60 hover:-translate-y-0.5 transition-all"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
