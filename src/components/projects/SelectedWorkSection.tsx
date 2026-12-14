import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Code2, Globe } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/projects';

function toWebpPaths(pngSrc: string): { desktop: string; mobile: string } {
  const base = pngSrc.replace(/\.png$/i, '');
  return {
    desktop: `${base}.webp`,
    mobile: `${base}-m.webp`,
  };
}

function DineOSDiagram() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-primary)] p-5 sm:p-7">
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
        <span className="tech-label text-[var(--accent)]">
          DINEOS // SYSTEM TOPOLOGY
        </span>
        <span className="tech-label text-[var(--text-muted)]">
          EXPRESS · SQLITE · JWT
        </span>
      </div>

      <div className="my-auto grid grid-cols-1 gap-3 py-5 sm:grid-cols-3">
        <div className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5">
          <span className="tech-label text-[10px] text-[var(--copper)]">
            CLIENT 01
          </span>
          <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
            Customer App
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
            Table ordering, live order tracker, co-occurrence recs &amp; support chat.
          </p>
        </div>

        <div className="rounded-[4px] border border-[var(--accent)]/60 bg-[var(--bg-secondary)] p-3.5">
          <span className="tech-label text-[10px] text-[var(--accent)]">
            CORE 02
          </span>
          <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
            Kitchen Display
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
            Incoming queue transitions: Preparing → Ready with live polling.
          </p>
        </div>

        <div className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-secondary)] p-3.5">
          <span className="tech-label text-[10px] text-[var(--copper)]">
            OPS 03
          </span>
          <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
            Admin Console
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
            Inventory alerts, trailing-average sales &amp; busy-hour forecasts.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 font-mono-tech text-[11px] text-[var(--text-muted)]">
        <span>/dineos/server/routes/ai.js</span>
        <span>Co-occurrence + Forecasting</span>
      </div>
    </div>
  );
}

function SentinelDiagram() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-primary)] p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5">
        <span className="tech-label text-[var(--accent)]">
          SENTINEL // AGENT CONSOLE
        </span>
        <span className="tech-label text-[var(--text-muted)]">
          SINGLE-FILE RUNTIME
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 py-4 text-xs">
        <div className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-secondary)] p-2.5">
          <span className="font-mono-tech text-[10px] text-[var(--copper)]">
            MODULE 01
          </span>
          <p className="mt-1 font-medium text-[var(--text-primary)]">Test Lab</p>
        </div>
        <div className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-secondary)] p-2.5">
          <span className="font-mono-tech text-[10px] text-[var(--copper)]">
            MODULE 02
          </span>
          <p className="mt-1 font-medium text-[var(--text-primary)]">
            Guardrail Tester
          </p>
        </div>
        <div className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-secondary)] p-2.5">
          <span className="font-mono-tech text-[10px] text-[var(--copper)]">
            MODULE 03
          </span>
          <p className="mt-1 font-medium text-[var(--text-primary)]">
            Risk Heatmap
          </p>
        </div>
        <div className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-secondary)] p-2.5">
          <span className="font-mono-tech text-[10px] text-[var(--copper)]">
            MODULE 04
          </span>
          <p className="mt-1 font-medium text-[var(--text-primary)]">
            Version Compare
          </p>
        </div>
      </div>

      <div className="border-t border-[var(--border)] pt-2.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
        Markdown &amp; Print Reliability Reports
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  const [showSecondary, setShowSecondary] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(960px) rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 4.5).toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    if (frameRef.current) {
      frameRef.current.style.transform = '';
    }
  };

  if (project.visualKind === 'dineos-diagram') {
    return (
      <div
        ref={frameRef}
        data-cursor="view"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)] transition-transform duration-300 ease-[var(--ease-out-expo)]"
      >
        <DineOSDiagram />
      </div>
    );
  }

  if (project.visualKind === 'sentinel-diagram') {
    return (
      <div
        ref={frameRef}
        data-cursor="view"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)] transition-transform duration-300 ease-[var(--ease-out-expo)]"
      >
        <SentinelDiagram />
      </div>
    );
  }

  const activeSrc =
    showSecondary && project.secondaryImageSrc
      ? project.secondaryImageSrc
      : project.imageSrc;

  const webp = activeSrc ? toWebpPaths(activeSrc) : null;

  return (
    <div
      ref={frameRef}
      data-cursor="view"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)] transition-transform duration-300 ease-[var(--ease-out-expo)]"
    >
      {activeSrc && webp && (
        <picture>
          <source media="(max-width: 767px)" srcSet={webp.mobile} type="image/webp" />
          <source srcSet={webp.desktop} type="image/webp" />
          <img
            src={activeSrc}
            alt={project.imageAlt ?? `${project.title} preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
          />
        </picture>
      )}

      {project.secondaryImageSrc && (
        <button
          type="button"
          onClick={() => setShowSecondary((prev) => !prev)}
          className="tech-label absolute right-3 bottom-3 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/90 px-3 py-1 text-[10px] text-[var(--text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--accent)]"
        >
          {showSecondary ? 'Primary View' : 'Alternate View'}
        </button>
      )}
    </div>
  );
}

function CaseStudyDrawer({
  project,
  expanded,
  onToggle,
}: {
  project: ProjectItem;
  expanded: boolean;
  onToggle: () => void;
}) {
  const panelId = `case-study-${project.id}`;

  return (
    <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={panelId}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
      >
        <span>{expanded ? 'Hide Case Study' : 'View Case Study'}</span>
        <ChevronDown
          size={14}
          className={`transition-transform duration-300 ${
            expanded ? 'rotate-180 text-[var(--accent)]' : ''
          }`}
        />
      </button>

      {expanded && (
        <div
          id={panelId}
          className="mt-4 space-y-4 rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)]/55 p-5"
        >
          <div>
            <span className="tech-label text-[10px] text-[var(--copper)]">
              ARCHITECTURE OVERVIEW
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {project.caseStudy.architecture}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2">
            <div>
              <span className="tech-label text-[10px] text-[var(--accent)]">
                ENGINEERING CHALLENGES
              </span>
              <ul className="mt-2 space-y-1.5">
                {project.caseStudy.challenges.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs leading-relaxed text-[var(--text-secondary)]"
                  >
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="tech-label text-[10px] text-[var(--text-primary)]">
                SOLUTIONS IMPLEMENTED
              </span>
              <ul className="mt-2 space-y-1.5">
                {project.caseStudy.solutions.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs leading-relaxed text-[var(--text-secondary)]"
                  >
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface SelectedWorkSectionProps {
  activeProjectId?: string | null;
}

export function SelectedWorkSection({ activeProjectId }: SelectedWorkSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const secondaryProjects = PROJECTS.filter((p) => !p.featured);

  useEffect(() => {
    if (activeProjectId) {
      setExpandedIds((prev) => ({ ...prev, [activeProjectId]: true }));
    }
  }, [activeProjectId]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-[1440px] border-t border-[var(--border)] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="tech-label text-[var(--accent)]">
            03 — Selected Work
          </span>
          <h2
            id="work-heading"
            data-reveal
            className="display-section mt-4 text-[var(--text-primary)]"
          >
            Engineered{' '}
            <em className="font-serif-editorial text-[var(--accent)]">
              exhibitions
            </em>{' '}
            &amp; software.
          </h2>
        </div>

        <p
          data-reveal
          className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]"
        >
          Four primary builds inspected directly from my public GitHub
          repositories—expand any case study for architecture, challenges, and
          engineering solutions.
        </p>
      </div>

      {/* Primary Four Projects */}
      <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
        {featuredProjects.map((project, idx) => {
          const isEven = idx % 2 === 1;
          const isExpanded = Boolean(expandedIds[project.id]);
          const isHighlighted = activeProjectId === project.id;

          return (
            <article
              key={project.id}
              id={`project-${project.id}`}
              data-reveal
              className={`grid grid-cols-1 items-start gap-8 py-12 transition-colors duration-300 lg:grid-cols-12 lg:gap-12 lg:py-16 ${
                isHighlighted ? 'bg-[var(--accent-soft)]/35 px-4 sm:px-6' : ''
              }`}
            >
              {/* Copy Column */}
              <div
                className={`flex flex-col lg:col-span-5 ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="tech-label text-[var(--accent)]">
                    {project.index}
                  </span>
                  <span className="h-px w-6 bg-[var(--border)]" />
                  <span className="tech-label text-[var(--text-muted)]">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-1 font-serif-editorial text-xl text-[var(--copper)]">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {project.summary}
                </p>

                <ul className="mt-5 space-y-2 border-l border-[var(--border)] pl-4">
                  {project.engineeringFocus.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Stack Chips */}
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {/* Verified Links */}
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="open"
                    className="editorial-link text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    <Code2 size={15} />
                    <span>Source on GitHub</span>
                    <ArrowUpRight size={14} className="text-[var(--accent)]" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="open"
                      className="editorial-link text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <Globe size={15} />
                      <span>Live Deployment</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>

                {/* Expandable Case Study */}
                <CaseStudyDrawer
                  project={project}
                  expanded={isExpanded}
                  onToggle={() => toggleExpanded(project.id)}
                />
              </div>

              {/* Visual Column */}
              <div
                className={`lg:col-span-7 ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <ProjectVisual project={project} />
              </div>
            </article>
          );
        })}
      </div>

      {/* Secondary Engineering Archive (SENTINEL) */}
      {secondaryProjects.length > 0 && (
        <div className="mt-14">
          <div className="mb-6 flex items-center justify-between">
            <span className="tech-label text-[var(--text-muted)]">
              Additional Engineering Prototype
            </span>
          </div>

          {secondaryProjects.map((project) => {
            const isExpanded = Boolean(expandedIds[project.id]);
            const isHighlighted = activeProjectId === project.id;

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                data-reveal
                className={`grid grid-cols-1 items-start gap-8 rounded-[6px] border p-6 sm:p-8 lg:grid-cols-12 ${
                  isHighlighted
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]/30'
                    : 'border-[var(--border)] bg-[var(--bg-secondary)]/55'
                }`}
              >
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="tech-label text-[var(--accent)]">
                      {project.index}
                    </span>
                    <span className="tech-label text-[var(--text-muted)]">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {project.title} —{' '}
                    <span className="font-serif-editorial font-normal text-[var(--copper)]">
                      {project.subtitle}
                    </span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="open"
                      className="editorial-link text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                    >
                      <Code2 size={15} />
                      <span>Inspect Repository</span>
                      <ArrowUpRight size={14} className="text-[var(--accent)]" />
                    </a>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <CaseStudyDrawer
                    project={project}
                    expanded={isExpanded}
                    onToggle={() => toggleExpanded(project.id)}
                  />
                </div>

                <div className="lg:col-span-5">
                  <ProjectVisual project={project} />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
