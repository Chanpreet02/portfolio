import React from 'react';
import { siteContent } from '../data/content';

/**
 * Paper-card style "Kind words" section.
 * Strictly hidden behind siteContent.flags.showTestimonials so no fake testimonials ever render.
 */
export const KindWords: React.FC = () => {
  if (!siteContent.flags.showTestimonials || siteContent.testimonials.length === 0) {
    return null;
  }

  return (
    <section id="kind-words" className="relative py-20 sm:py-28 border-t border-borderc">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Kind Words
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
            Notes from teams &amp; founders.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {siteContent.testimonials.map((t) => (
            <blockquote
              key={t.id}
              style={{ transform: `rotate(${t.rotation}deg)` }}
              className="paper-card relative rounded-2xl border border-borderc p-6 pt-8 transition-transform duration-300 hover:rotate-0"
            >
              {/* Masking tape detail */}
              <span
                aria-hidden="true"
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-16 rounded-sm bg-warm/30 backdrop-blur-sm"
              />
              <p className="text-sm sm:text-base leading-8 text-text-primary font-medium">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-5 pt-3 border-t border-borderc">
                <p className="font-display text-sm font-bold text-text-primary">{t.author}</p>
                <p className="text-xs font-mono text-text-muted">
                  {t.role} · {t.company}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
