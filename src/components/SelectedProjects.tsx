import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronDown, AlertTriangle, Package, Layers, Download } from 'lucide-react';
import { siteContent, ProjectItem } from '../data/content';
import { useEffects } from '../context/EffectsContext';
import { CrashExplainerDemo } from './CrashExplainerDemo';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const SelectedProjects: React.FC = () => {
  const { effectsEnabled, prefersReducedMotion, isTouchDevice, isMobileViewport, setBotSection } =
    useEffects();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const featured = siteContent.projects.find((p) => p.featured) ?? siteContent.projects[0];
  const restProjects = siteContent.projects.filter((p) => p.id !== featured.id);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setBotSection('projects');
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [setBotSection]);

  useEffect(() => {
    if (prefersReducedMotion || !effectsEnabled || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.project-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [effectsEnabled, prefersReducedMotion]);

  const canFloatPreview = effectsEnabled && !prefersReducedMotion && !isTouchDevice && !isMobileViewport;

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canFloatPreview || !previewRef.current) return;
    const offsetX = 24;
    const offsetY = -70;
    const clampedX = Math.min(e.clientX + offsetX, window.innerWidth - 340);
    const clampedY = Math.max(84, Math.min(e.clientY + offsetY, window.innerHeight - 230));
    previewRef.current.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-20 sm:py-28 border-t border-borderc"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="project-reveal font-mono text-xs uppercase tracking-widest text-accent">
              01 // {siteContent.projectsSection.eyebrow}
            </p>
            <h2 className="project-reveal font-display text-3xl sm:text-5xl font-bold text-text-primary leading-tight">
              {siteContent.projectsSection.heading}
            </h2>
            <p className="project-reveal text-base text-text-secondary leading-relaxed">
              {siteContent.projectsSection.subheading}
            </p>
          </div>

          <div className="project-reveal">
            <MagneticButton>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-borderc bg-bg-elevated px-5 py-2.5 text-sm font-semibold text-text-primary hover:border-accent/60 transition-colors"
              >
                <span>{siteContent.projectsSection.viewAllLabel}</span>
                <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </Link>
            </MagneticButton>
          </div>
        </div>

        {/* 01 FEATURED CARD */}
        <article className="project-reveal mt-12 rounded-3xl border border-accent/35 bg-gradient-to-br from-bg-elevated via-bg-secondary to-bg-elevated p-6 sm:p-8 lg:p-10 shadow-[0_24px_70px_-20px_var(--accent-glow)]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-sm font-semibold text-accent">
                  {featured.number}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-mono font-semibold text-accent">
                  <Package className="h-3.5 w-3.5" aria-hidden="true" />
                  FEATURED OPEN SOURCE
                </span>
                <span className="rounded-full border border-borderc px-3 py-1 text-xs font-mono text-text-muted">
                  MIT · pub.dev
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-4xl font-bold text-text-primary">
                  {featured.title}
                </h3>
                <p className="mt-2 text-sm font-mono text-warm">{featured.role}</p>
              </div>

              <p className="text-base leading-relaxed text-text-secondary">{featured.summary}</p>

              <ul className="space-y-2 text-sm text-text-secondary">
                {featured.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-1">
                {featured.techTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-borderc bg-bg-primary/70 px-3 py-1 text-xs font-mono text-text-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {featured.links.length > 0 && (
                <div className="pt-2">
                  {featured.links.map((lnk) => (
                    <MagneticButton key={lnk.url}>
                      <a
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-[#070A0F] hover:brightness-110 transition-all"
                      >
                        <span>{lnk.label}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </MagneticButton>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              {featured.crashDemo && (
                <CrashExplainerDemo
                  rawError={featured.crashDemo.rawError}
                  sanitizedNote={featured.crashDemo.sanitizedNote}
                  plainExplanation={featured.crashDemo.plainExplanation}
                  suggestedFix={featured.crashDemo.suggestedFix}
                />
              )}
            </div>
          </div>
        </article>

        {/* 02 - 04 NUMBERED LIST (Cursor Preview on Desktop / Accordion on Mobile & Click) */}
        <div
          className="relative mt-10 divide-y divide-borderc border-y border-borderc"
          onMouseMove={handleListMouseMove}
          onMouseLeave={() => setHoveredProject(null)}
        >
          {restProjects.map((project) => {
            const isExpanded = expandedId === project.id;
            const downloadLink = project.links.find((l) => l.kind === 'download');
            return (
              <div
                key={project.id}
                onMouseEnter={() => canFloatPreview && setHoveredProject(project)}
                className="project-reveal group transition-colors hover:bg-bg-elevated/40"
              >
                <div className="flex w-full items-center justify-between gap-3 py-6 px-2 sm:px-4">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedId(isExpanded ? null : project.id)}
                    className="flex flex-1 min-w-0 items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-start sm:items-center gap-4 sm:gap-8 min-w-0">
                      <span className="font-mono text-sm sm:text-base font-semibold text-accent shrink-0">
                        {project.number}
                      </span>

                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary group-hover:text-accent transition-colors">
                            {project.title}
                          </h3>
                          {project.isPlaceholder && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-warm/45 bg-warm-soft px-2.5 py-0.5 text-[11px] font-mono font-semibold text-warm">
                              <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                              PLACEHOLDER
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-text-secondary line-clamp-1">
                          {project.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="hidden lg:flex items-center gap-1.5">
                        {project.techTags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-borderc bg-bg-secondary px-2.5 py-0.5 text-[11px] font-mono text-text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <ChevronDown
                        className={`h-5 w-5 text-text-muted transition-transform duration-300 ${
                          isExpanded ? 'rotate-180 text-accent' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {downloadLink && (
                    <a
                      href={downloadLink.url}
                      download
                      rel="noopener noreferrer"
                      aria-label={`Download ${project.title}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-3.5 py-1.5 text-xs font-mono font-semibold text-accent hover:bg-accent hover:text-[#070A0F] transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">{downloadLink.label}</span>
                      <span className="sm:hidden">APK</span>
                    </a>
                  )}
                </div>

                {/* Accordion / Expanded Detail Drawer */}
                {isExpanded && (
                  <div className="px-4 pb-7 pt-1 sm:pl-16 space-y-4">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-warm">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.role}</span>
                    </div>

                    <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-text-secondary">
                      {project.summary}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-text-secondary">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {project.architectureNote && (
                      <p className="rounded-xl border border-borderc bg-bg-primary/70 px-3.5 py-2.5 text-xs font-mono text-text-muted">
                        Architecture: {project.architectureNote}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {project.techTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-borderc bg-bg-elevated px-2.5 py-1 text-xs font-mono text-text-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.links.length > 0 && (
                      <div className="flex flex-wrap gap-3 pt-1">
                        {project.links.map((lnk) =>
                          lnk.kind === 'download' ? (
                            <a
                              key={lnk.label}
                              href={lnk.url}
                              download
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs sm:text-sm font-semibold text-[#070A0F] hover:brightness-110 transition-all"
                            >
                              <Download className="h-4 w-4" aria-hidden="true" />
                              <span>{lnk.label}</span>
                            </a>
                          ) : (
                            <a
                              key={lnk.label}
                              href={lnk.url}
                              target={lnk.url.startsWith('http') ? '_blank' : undefined}
                              rel={lnk.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                            >
                              <span>{lnk.label}</span>
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {/* Desktop Cursor-Following Preview Card */}
          {canFloatPreview && hoveredProject && (
            <div
              ref={previewRef}
              aria-hidden="true"
              className="pointer-events-none fixed top-0 left-0 z-40 w-80 rounded-2xl border border-accent/35 bg-bg-elevated/95 p-4 shadow-2xl backdrop-blur-md transition-opacity duration-150"
            >
              <div className="flex items-center justify-between text-xs font-mono text-accent mb-2">
                <span>{hoveredProject.number} · {hoveredProject.category}</span>
                {hoveredProject.isPlaceholder && (
                  <span className="text-warm">Template</span>
                )}
              </div>
              <p className="font-display text-base font-bold text-text-primary">
                {hoveredProject.title}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-text-secondary line-clamp-3">
                {hoveredProject.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {hoveredProject.techTags.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-bg-primary px-2 py-0.5 text-[10px] font-mono text-text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <p className="mt-2.5 text-[11px] font-mono text-accent">
                Click row to expand architecture &rarr;
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
