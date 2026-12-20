import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent } from '../data/content';
import { useEffects } from '../context/EffectsContext';

gsap.registerPlugin(ScrollTrigger);

export const AboutStats: React.FC = () => {
  const { effectsEnabled, prefersReducedMotion } = useEffects();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const counters = el.querySelectorAll<HTMLElement>('[data-count-to]');
    if (prefersReducedMotion || !effectsEnabled) {
      counters.forEach((node) => {
        node.textContent = node.dataset.countTo || '0';
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      });

      counters.forEach((node) => {
        const target = Number(node.dataset.countTo || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = Math.round(obj.val).toString();
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [effectsEnabled, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-20 sm:py-28 border-t border-borderc"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="about-reveal font-mono text-xs uppercase tracking-widest text-accent">
              00 // About &amp; Impact
            </p>
            <h2 className="about-reveal font-display text-3xl sm:text-4xl font-bold text-text-primary leading-tight">
              {siteContent.about.heading}
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="about-reveal text-base sm:text-lg leading-relaxed text-text-secondary">
              {siteContent.about.paragraph}
            </p>
          </div>
        </div>

        {/* Animated Stats Grid */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {siteContent.about.stats.map((stat) => (
            <div
              key={stat.id}
              className="about-reveal group rounded-2xl border border-borderc bg-bg-elevated/70 p-5 hover:border-accent/45 transition-colors"
            >
              <div className="font-display text-3xl sm:text-4xl font-bold text-text-primary tabular-nums">
                {stat.prefix}
                <span data-count-to={stat.value}>{stat.value}</span>
                <span className="text-accent">{stat.suffix}</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-text-primary">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-text-muted">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
