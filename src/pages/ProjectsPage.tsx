import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, AlertTriangle, Package, Layers, Download } from 'lucide-react';
import { siteContent, ProjectItem } from '../data/content';
import { useEffects } from '../context/EffectsContext';
import { PageTransition } from '../components/PageTransition';
import { CrashExplainerDemo } from '../components/CrashExplainerDemo';
import { MagneticButton } from '../components/MagneticButton';
import { Contact } from '../components/Contact';

type CategoryFilter = 'All' | ProjectItem['category'];

export const ProjectsPage: React.FC = () => {
  const { setBotSection, scrollToTarget } = useEffects();
  const [filter, setFilter] = useState<CategoryFilter>('All');

  useEffect(() => {
    setBotSection('projects');
    scrollToTarget(0);
  }, [setBotSection, scrollToTarget]);

  const categories: CategoryFilter[] = ['All', 'Package', 'Mobile App'];
  const visibleProjects =
    filter === 'All'
      ? siteContent.projects
      : siteContent.projects.filter((p) => p.category === filter);

  return (
    <PageTransition>
      <main id="main-content" className="pt-12 sm:pt-16">
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-20">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-text-muted hover:text-accent transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to home</span>
          </Link>

          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Archive // All Projects
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-bold text-text-primary leading-[1.02]">
                Everything I&apos;ve built &amp; shipped.
              </h1>
              <p className="text-base sm:text-lg text-text-secondary">
                {siteContent.projectsSection.subheading}
              </p>
            </div>

            {/* Category Filter */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-mono transition-colors border ${
                    filter === cat
                      ? 'border-accent bg-accent text-[#070A0F] font-semibold'
                      : 'border-borderc bg-bg-elevated text-text-secondary hover:border-accent/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Project Cards */}
          <div className="mt-12 space-y-8">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className={`rounded-3xl border p-6 sm:p-8 lg:p-10 transition-colors ${
                  project.featured
                    ? 'border-accent/40 bg-gradient-to-br from-bg-elevated via-bg-secondary to-bg-elevated'
                    : project.isPlaceholder
                      ? 'border-dashed border-warm/45 bg-bg-elevated/40'
                      : 'border-borderc bg-bg-elevated/75'
                }`}
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  <div className={`${project.crashDemo ? 'lg:col-span-6' : 'lg:col-span-12'} space-y-5`}>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-sm font-semibold text-accent">
                        {project.number}
                      </span>
                      <span className="rounded-full border border-borderc bg-bg-primary px-3 py-1 text-xs font-mono text-text-secondary">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-mono font-semibold text-accent">
                          <Package className="h-3.5 w-3.5" aria-hidden="true" />
                          FEATURED
                        </span>
                      )}
                      {project.isPlaceholder && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-warm/45 bg-warm-soft px-3 py-1 text-xs font-mono font-semibold text-warm">
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          PLACEHOLDER — EDIT IN content.ts
                        </span>
                      )}
                    </div>

                    <div>
                      <h2 className="font-display text-2xl sm:text-4xl font-bold text-text-primary">
                        {project.title}
                      </h2>
                      <p className="mt-2 inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-warm">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{project.role}</span>
                      </p>
                    </div>

                    <p className="text-base leading-relaxed text-text-secondary">
                      {project.summary}
                    </p>

                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-text-secondary">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {project.architectureNote && (
                      <p className="rounded-xl border border-borderc bg-bg-primary/70 px-4 py-3 text-xs font-mono text-text-muted">
                        Architecture: {project.architectureNote}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {project.techTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-borderc bg-bg-primary/80 px-3 py-1 text-xs font-mono text-text-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.links.length > 0 && (
                      <div className="flex flex-wrap gap-3 pt-1">
                        {project.links.map((lnk) => (
                          <MagneticButton key={lnk.label}>
                            <a
                              href={lnk.url}
                              download={lnk.kind === 'download' ? true : undefined}
                              target={
                                lnk.kind !== 'download' && lnk.url.startsWith('http')
                                  ? '_blank'
                                  : undefined
                              }
                              rel={lnk.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-[#070A0F] hover:brightness-110 transition-all"
                            >
                              {lnk.kind === 'download' ? (
                                <Download className="h-4 w-4" aria-hidden="true" />
                              ) : null}
                              <span>{lnk.label}</span>
                              {lnk.kind !== 'download' ? (
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                              ) : null}
                            </a>
                          </MagneticButton>
                        ))}
                      </div>
                    )}
                  </div>

                  {project.crashDemo && (
                    <div className="lg:col-span-6">
                      <CrashExplainerDemo
                        rawError={project.crashDemo.rawError}
                        sanitizedNote={project.crashDemo.sanitizedNote}
                        plainExplanation={project.crashDemo.plainExplanation}
                        suggestedFix={project.crashDemo.suggestedFix}
                      />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <Contact />
      </main>
    </PageTransition>
  );
};
