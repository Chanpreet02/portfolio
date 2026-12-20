import React from 'react';
import { Sparkles, PauseCircle } from 'lucide-react';
import { useEffects } from '../context/EffectsContext';

export const EffectsPill: React.FC = () => {
  const { effectsEnabled, toggleEffects, prefersReducedMotion } = useEffects();

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        type="button"
        onClick={toggleEffects}
        aria-pressed={effectsEnabled}
        title={
          prefersReducedMotion
            ? 'Reduced motion preference detected; click to toggle effects'
            : 'Toggle smooth scrolling, 3D hero, and heavy animations'
        }
        className="inline-flex items-center gap-2 rounded-full border border-borderc bg-bg-glass px-3.5 py-2 text-xs font-mono text-text-primary shadow-lg backdrop-blur-md hover:border-accent/60 transition-colors"
      >
        {effectsEnabled ? (
          <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        ) : (
          <PauseCircle className="h-3.5 w-3.5 text-warm" aria-hidden="true" />
        )}
        <span>Effects: {effectsEnabled ? 'ON' : 'OFF'}</span>
      </button>
    </div>
  );
};
