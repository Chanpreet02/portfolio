import React, { useEffect, useState } from 'react';
import { ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import { useEffects } from '../context/EffectsContext';

interface CrashExplainerDemoProps {
  rawError: string;
  sanitizedNote: string;
  plainExplanation: string;
  suggestedFix: string;
}

type DemoStage = 'crash' | 'sanitize' | 'explain';

export const CrashExplainerDemo: React.FC<CrashExplainerDemoProps> = ({
  rawError,
  sanitizedNote,
  plainExplanation,
  suggestedFix,
}) => {
  const { prefersReducedMotion, effectsEnabled } = useEffects();
  const [stage, setStage] = useState<DemoStage>('explain');

  useEffect(() => {
    if (prefersReducedMotion || !effectsEnabled) {
      setStage('explain');
      return;
    }

    const stages: DemoStage[] = ['crash', 'sanitize', 'explain'];
    let idx = 0;
    setStage(stages[0]);

    const timer = window.setInterval(() => {
      idx = (idx + 1) % stages.length;
      setStage(stages[idx]);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [effectsEnabled, prefersReducedMotion]);

  return (
    <div className="rounded-2xl border border-borderc bg-bg-primary/90 p-4 sm:p-5 font-mono text-xs shadow-inner">
      {/* Header tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-borderc">
        <div className="flex items-center gap-2 text-text-secondary">
          <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>kDebugMode inspector</span>
        </div>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Crash explainer stages">
          {(
            [
              { id: 'crash', label: '1. Crash' },
              { id: 'sanitize', label: '2. Sanitise' },
              { id: 'explain', label: '3. Plain Fix' },
            ] as const
          ).map((step) => (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={stage === step.id}
              onClick={() => setStage(step.id)}
              className={`rounded-full px-2.5 py-0.5 text-[11px] transition-colors ${
                stage === step.id
                  ? 'bg-accent text-[#070A0F] font-semibold'
                  : 'bg-bg-elevated text-text-muted hover:text-text-primary'
              }`}
            >
              {step.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stage body */}
      {stage === 'crash' && (
        <div className="space-y-2 animate-fadeIn">
          <span className="inline-block rounded bg-warm-soft px-2 py-0.5 text-[11px] text-warm">
            Raw FlutterError + Header
          </span>
          <pre className="overflow-x-auto whitespace-pre-wrap break-words text-[11px] leading-relaxed text-text-secondary">
            {rawError}
          </pre>
        </div>
      )}

      {stage === 'sanitize' && (
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-1.5 rounded bg-accent-soft px-2 py-0.5 text-[11px] text-accent">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{sanitizedNote}</span>
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap break-words text-[11px] leading-relaxed text-text-secondary">
            {rawError.replace(/Bearer\s+\S+/g, 'Bearer [REDACTED_JWT]')}
          </pre>
        </div>
      )}

      {stage === 'explain' && (
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded bg-accent-soft px-2 py-0.5 text-[11px] text-accent">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Plain-language diagnosis</span>
          </div>
          <p className="font-sans text-xs sm:text-sm leading-relaxed text-text-primary">
            {plainExplanation}
          </p>
          <div className="rounded-xl border border-accent/25 bg-accent-soft/60 p-2.5 text-[11px] text-text-primary">
            <span className="font-semibold text-accent">Fix: </span>
            {suggestedFix}
          </div>
        </div>
      )}
    </div>
  );
};
