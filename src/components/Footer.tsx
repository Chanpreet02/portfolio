import React from 'react';
import { ArrowUp } from 'lucide-react';
import { siteContent } from '../data/content';
import { useEffects } from '../context/EffectsContext';

export const Footer: React.FC = () => {
  const { scrollToTarget } = useEffects();

  return (
    <footer className="border-t border-borderc bg-bg-secondary/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs font-mono text-text-muted text-center sm:text-left">
          <span>{siteContent.footer.copyright}</span>
          <span className="hidden sm:inline" aria-hidden="true">·</span>
          <span>{siteContent.footer.credit}</span>
        </div>

        <button
          type="button"
          onClick={() => scrollToTarget(0)}
          className="inline-flex items-center gap-2 rounded-full border border-borderc bg-bg-elevated px-4 py-2 text-xs font-mono text-text-primary hover:border-accent/60 transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
};
