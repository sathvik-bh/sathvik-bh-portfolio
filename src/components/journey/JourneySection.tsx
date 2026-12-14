import { useEffect, useRef } from 'react';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { EDUCATION_RECORD, JOURNEY_MILESTONES } from '../../data/education';
import { clamp, driveSection, easeOutCubic, range, scrollToTarget } from '../../utils/scrollEngine';

interface JourneySectionProps {
  reducedMotion: boolean;
}

export function JourneySection({ reducedMotion }: JourneySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const riderRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const paths = pathRefs.current.filter((p): p is SVGPathElement => p !== null);
    if (paths.length === 0) return;

    if (reducedMotion) {
      paths.forEach((p) => {
        p.style.strokeDashoffset = '0';
      });
      return;
    }

    return driveSection(sectionRef.current, (p) => {
      const u = range(p, 0.05, 0.88) * paths.length;
      const active = clamp(Math.floor(u), 0, paths.length - 1);

      paths.forEach((path, idx) => {
        const k = easeOutCubic(clamp(u - idx));
        path.style.strokeDashoffset = String(1 - k);
        if (idx === active && riderRef.current) {
          const len = path.getTotalLength();
          const pt = path.getPointAtLength(len * k);
          riderRef.current.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
        }
      });
    });
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      aria-labelledby="journey-heading"
      className="mx-auto max-w-[1440px] border-t border-[var(--border)] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="tech-label text-[var(--accent)]">
            05 — Education &amp; Learning Journey
          </span>
          <h2
            id="journey-heading"
            data-reveal
            className="display-section mt-4 text-[var(--text-primary)]"
          >
            From first principles to{' '}
            <em className="font-serif-editorial text-[var(--accent)]">
              interactive
            </em>{' '}
            systems.
          </h2>
        </div>
      </div>

      {/* Verified Academic Banner */}
      <div
        data-reveal
        className="mb-14 grid grid-cols-1 gap-6 rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
      >
        <div className="flex items-start gap-4 lg:col-span-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--accent)]">
            <GraduationCap size={20} />
          </div>
          <div>
            <span className="tech-label text-[var(--copper)]">
              ACADEMIC RECORD
            </span>
            <h3 className="mt-1 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
              {EDUCATION_RECORD.degree}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {EDUCATION_RECORD.institution}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-4 sm:grid-cols-3 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <div>
            <dt className="tech-label text-[10px] text-[var(--text-muted)]">
              Affiliation
            </dt>
            <dd className="mt-1 text-xs font-medium text-[var(--text-primary)] sm:text-sm">
              {EDUCATION_RECORD.university}
            </dd>
          </div>
          <div>
            <dt className="tech-label text-[10px] text-[var(--text-muted)]">
              Status
            </dt>
            <dd className="mt-1 text-xs font-medium text-[var(--text-primary)] sm:text-sm">
              {EDUCATION_RECORD.status}
            </dd>
          </div>
          <div>
            <dt className="tech-label text-[10px] text-[var(--text-muted)]">
              Origin
            </dt>
            <dd className="mt-1 text-xs font-medium text-[var(--text-primary)] sm:text-sm">
              {EDUCATION_RECORD.hometown}
            </dd>
          </div>
        </dl>

        <dl className="grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-5 sm:grid-cols-4 lg:col-span-12">
          <div>
            <dt className="tech-label text-[10px] text-[var(--text-muted)]">
              CGPA
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-[var(--text-primary)]">
              {EDUCATION_RECORD.cgpa}
            </dd>
          </div>
          <div>
            <dt className="tech-label text-[10px] text-[var(--text-muted)]">
              12th Grade
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-[var(--text-primary)]">
              {EDUCATION_RECORD.class12}
            </dd>
          </div>
          <div>
            <dt className="tech-label text-[10px] text-[var(--text-muted)]">
              10th Grade
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-[var(--text-primary)]">
              {EDUCATION_RECORD.class10}
            </dd>
          </div>
          <div>
            <dt className="tech-label text-[10px] text-[var(--text-muted)]">
              Expected Graduation
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-[var(--accent)]">
              {EDUCATION_RECORD.expectedGraduation}
            </dd>
          </div>
        </dl>
      </div>

      {/* Scroll-Drawn Trajectory Diagram (Desktop & Tablet) */}
      <div
        data-reveal
        className="mb-12 hidden rounded-[6px] border border-[var(--border)] bg-[var(--bg-primary)] p-5 md:block"
        aria-hidden="true"
      >
        <div className="mb-2 flex items-center justify-between">
          <span className="tech-label text-[10px] text-[var(--text-muted)]">
            SCROLL-INKED LEARNING TRAJECTORY
          </span>
          <span className="tech-label text-[10px] text-[var(--copper)]">
            01 C-PROGRAMS → 02 B.TECH AIML → 03 DSA → 04 3D &amp; AI
          </span>
        </div>

        <svg viewBox="0 0 1120 110" className="h-24 w-full" fill="none">
          {/* Ghost route */}
          <g
            stroke="var(--border)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          >
            <path d="M 40 55 C 160 15, 250 15, 370 55" />
            <path d="M 370 55 C 490 95, 580 95, 700 55" />
            <path d="M 700 55 C 840 15, 940 15, 1080 55" />
          </g>

          {/* Inked active legs */}
          <g strokeWidth="2.2" strokeLinecap="round">
            <path
              ref={(el) => {
                pathRefs.current[0] = el;
              }}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={reducedMotion ? 0 : 1}
              stroke="var(--copper)"
              d="M 40 55 C 160 15, 250 15, 370 55"
            />
            <path
              ref={(el) => {
                pathRefs.current[1] = el;
              }}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={reducedMotion ? 0 : 1}
              stroke="var(--text-primary)"
              d="M 370 55 C 490 95, 580 95, 700 55"
            />
            <path
              ref={(el) => {
                pathRefs.current[2] = el;
              }}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={reducedMotion ? 0 : 1}
              stroke="var(--accent)"
              d="M 700 55 C 840 15, 940 15, 1080 55"
            />
          </g>

          {/* Station Nodes */}
          {[40, 370, 700, 1080].map((cx, i) => (
            <g key={cx}>
              <circle
                cx={cx}
                cy={55}
                r="6"
                fill="var(--bg-primary)"
                stroke={i === 3 ? 'var(--accent)' : 'var(--text-primary)'}
                strokeWidth="2"
              />
              <text
                x={cx}
                y={96}
                textAnchor={i === 0 ? 'start' : i === 3 ? 'end' : 'middle'}
                fill="var(--text-muted)"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                0{i + 1}
              </text>
            </g>
          ))}

          {/* Moving Rider */}
          <g ref={riderRef} transform="translate(40 55)">
            <circle r="10" fill="var(--accent)" opacity="0.24" />
            <circle r="4.5" fill="var(--accent)" />
          </g>
        </svg>
      </div>

      {/* Four Chronological Milestones */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {JOURNEY_MILESTONES.map((step, idx) => {
          const isInternalAnchor = step.artifactUrl?.startsWith('#');
          return (
            <article
              key={step.index}
              data-reveal
              style={{ '--i': idx } as React.CSSProperties}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)]/45 p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                  <span className="tech-label text-[var(--accent)]">
                    {step.index} // {step.phase}
                  </span>
                  <span className="tech-label text-[10px] text-[var(--text-muted)]">
                    {step.periodLabel}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-1 font-serif-editorial text-lg text-[var(--copper)]">
                  {step.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {step.coordinates}
                </span>

                {step.artifactLabel && step.artifactUrl && (
                  <a
                    href={step.artifactUrl}
                    target={isInternalAnchor ? undefined : '_blank'}
                    rel={isInternalAnchor ? undefined : 'noopener noreferrer'}
                    onClick={(e) => {
                      if (isInternalAnchor && step.artifactUrl) {
                        e.preventDefault();
                        scrollToTarget(step.artifactUrl);
                      }
                    }}
                    className="editorial-link text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    <span>{step.artifactLabel}</span>
                    <ArrowUpRight size={13} className="text-[var(--accent)]" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
