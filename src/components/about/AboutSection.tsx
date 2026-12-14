import { useEffect, useRef } from 'react';
import { PROFILE } from '../../data/profile';
import { bindParallaxFrame } from '../../animations/scrollAnimations';
import { Monogram } from '../ui/Monogram';

interface AboutSectionProps {
  reducedMotion: boolean;
}

export function AboutSection({ reducedMotion }: AboutSectionProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return bindParallaxFrame(frameRef.current, mediaRef.current, reducedMotion);
  }, [reducedMotion]);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1440px] border-t border-[var(--border)] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
        <span className="tech-label text-[var(--accent)]">02 — About</span>
        <span className="tech-label text-[var(--text-muted)]">
          {PROFILE.hometown} → {PROFILE.location}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Editorial Biography */}
        <div className="lg:col-span-7">
          <h2
            id="about-heading"
            data-reveal
            className="display-section text-[var(--text-primary)]"
          >
            Studying intelligence,{' '}
            <em className="font-serif-editorial text-[var(--accent)]">
              building
            </em>{' '}
            the interface.
          </h2>

          <p
            data-reveal
            style={{ '--i': 1 } as React.CSSProperties}
            className="mt-7 text-lg leading-relaxed font-medium text-[var(--text-primary)] sm:text-xl"
          >
            {PROFILE.aboutLead}
          </p>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                data-reveal
                style={{ '--i': idx + 2 } as React.CSSProperties}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Academic Facts Grid */}
          <dl
            data-reveal
            style={{ '--i': 5 } as React.CSSProperties}
            className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-7 sm:grid-cols-2"
          >
            <div>
              <dt className="tech-label text-[var(--text-muted)]">Degree &amp; Track</dt>
              <dd className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                {PROFILE.degree} — {PROFILE.specialization}
              </dd>
            </div>
            <div>
              <dt className="tech-label text-[var(--text-muted)]">Institution</dt>
              <dd className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                {PROFILE.institution}
              </dd>
            </div>
            <div>
              <dt className="tech-label text-[var(--text-muted)]">University</dt>
              <dd className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                {PROFILE.university}
              </dd>
            </div>
            <div>
              <dt className="tech-label text-[var(--text-muted)]">Hometown</dt>
              <dd className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                {PROFILE.hometown}
              </dd>
            </div>
          </dl>

          {/* Interests */}
          <div
            data-reveal
            style={{ '--i': 6 } as React.CSSProperties}
            className="mt-9 border-t border-[var(--border-subtle)] pt-6"
          >
            <p className="tech-label mb-3 text-[var(--text-muted)]">
              Areas of Focus
            </p>
            <ul className="flex flex-wrap gap-2">
              {PROFILE.interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-secondary)]"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Editorial Portrait Frame with Clip-Path Reveal */}
        <div className="lg:col-span-5">
          <figure
            data-portrait-reveal
            ref={frameRef}
            className="group relative overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)]"
          >
            <div className="aspect-[4/5] w-full overflow-hidden">
              <div ref={mediaRef} className="h-[108%] w-full -translate-y-[4%]">
                {__HAS_PORTRAIT__ ? (
                  <img
                    src={__PORTRAIT_SRC__}
                    alt="Sathvik B H standing near a waterfall wearing a blue denim jacket and sunglasses"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_20%] grayscale-[35%] contrast-[1.04] transition-all duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-secondary)] p-7 sm:p-9">
                    <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                      <span className="tech-label text-[var(--accent)]">
                        PORTRAIT PLATE // 02
                      </span>
                      <span className="tech-label text-[var(--text-muted)]">
                        4:5 EDITORIAL
                      </span>
                    </div>

                    <div className="my-auto flex flex-col items-center py-8 text-center">
                      <Monogram
                        size={76}
                        className="text-[var(--text-primary)]"
                      />
                      <p className="mt-6 font-serif-editorial text-3xl text-[var(--text-primary)]">
                        Sathvik B H
                      </p>
                      <p className="mt-2 max-w-xs text-xs leading-relaxed text-[var(--text-secondary)]">
                        B.Tech AI &amp; ML Engineering Student · Global Academy of
                        Technology, Bengaluru
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
                      <span className="tech-label text-[10px] text-[var(--text-muted)]">
                        BENGALURU · KARNATAKA
                      </span>
                      <span className="tech-label text-[10px] text-[var(--copper)]">
                        B.TECH AI &amp; ML
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <figcaption className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-primary)] px-4 py-3">
              <span className="tech-label text-[11px] text-[var(--text-secondary)]">
                Sathvik B H — Engineering Student
              </span>
              <span className="tech-label text-[11px] text-[var(--copper)]">
                GAT · VTU
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
