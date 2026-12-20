import React from 'react';
import { GraduationCap } from 'lucide-react';
import { siteContent } from '../data/content';

export const Education: React.FC = () => {
  const { degree, institution, graduated, highlights } = siteContent.education;

  return (
    <section id="education" className="relative py-16 sm:py-20 border-t border-borderc">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 rounded-3xl border border-borderc bg-bg-elevated/60 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/35 bg-accent-soft text-accent">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                04 // Education
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-text-primary">{degree}</h2>
              <p className="mt-1 text-sm sm:text-base text-text-secondary">
                {institution} · <span className="font-mono text-text-primary">{graduated}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-borderc bg-bg-primary/70 px-3 py-1 text-xs font-mono text-text-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
