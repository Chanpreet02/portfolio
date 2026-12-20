import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, Phone, MapPin, ArrowUpRight, Globe } from 'lucide-react';
import { siteContent } from '../data/content';
import { useEffects } from '../context/EffectsContext';
import { MagneticButton } from './MagneticButton';

export const Contact: React.FC = () => {
  const { setBotSection } = useEffects();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setBotSection('contact');
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [setBotSection]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteContent.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-20 sm:py-28 border-t border-borderc overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-72 w-[38rem] rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-borderc bg-bg-elevated/85 p-8 sm:p-12 lg:p-14">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            05 // Contact
          </p>

          <h2 className="mt-4 font-display text-4xl sm:text-6xl font-bold text-text-primary leading-[1.03]">
            {siteContent.contact.heading}
          </h2>

          <p className="mt-4 max-w-2xl text-base sm:text-lg text-text-secondary leading-relaxed">
            {siteContent.contact.subheading}
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-4 py-1.5 text-xs sm:text-sm font-medium text-accent">
            <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{siteContent.contact.availabilityNote}</span>
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <a
                href={`mailto:${siteContent.contact.email}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-[#070A0F] shadow-[0_12px_30px_var(--accent-glow)] hover:brightness-110 transition-all"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email me</span>
              </a>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 rounded-full border border-borderc bg-bg-primary px-5 py-3.5 text-sm font-mono text-text-primary hover:border-accent/60 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span className="text-accent">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-text-muted" aria-hidden="true" />
                    <span>{siteContent.contact.email}</span>
                  </>
                )}
              </button>
            </MagneticButton>

            <MagneticButton>
              <a
                href={siteContent.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-borderc bg-bg-primary px-5 py-3.5 text-sm font-semibold text-text-primary hover:border-accent/60 transition-colors"
              >
                <span>{siteContent.contact.linkedinLabel}</span>
                <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </a>
            </MagneticButton>
          </div>

          {/* Direct Metadata */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-borderc pt-8 sm:grid-cols-3 text-sm">
            <div className="flex items-center gap-3 text-text-secondary">
              <Mail className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${siteContent.contact.email}`}
                className="link-underline text-text-primary font-mono text-xs sm:text-sm break-all"
              >
                {siteContent.contact.email}
              </a>
            </div>

            <div className="flex items-center gap-3 text-text-secondary">
              <Phone className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
              <a
                href={siteContent.contact.phoneHref}
                className="link-underline text-text-primary font-mono text-xs sm:text-sm"
              >
                {siteContent.contact.phone}
              </a>
            </div>

            <div className="flex items-center gap-3 text-text-secondary">
              <MapPin className="h-4 w-4 text-warm shrink-0" aria-hidden="true" />
              <span className="text-text-primary text-xs sm:text-sm">
                {siteContent.contact.location}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Toast notification on copy */}
      {copied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 right-4 z-50 rounded-full border border-accent/50 bg-bg-elevated px-4 py-2 text-xs font-mono text-accent shadow-xl backdrop-blur-md"
        >
          Copied {siteContent.contact.email} to clipboard!
        </div>
      )}
    </section>
  );
};
