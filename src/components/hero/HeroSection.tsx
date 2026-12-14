import { lazy, Suspense, useEffect, useState, type MutableRefObject } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { SOCIAL_LINKS } from '../../data/social';
import { formatISTTime } from '../../utils/formatIST';
import { scrollToTarget } from '../../utils/scrollEngine';
import { MagneticButton } from '../ui/MagneticButton';
import type { NormalizedPointer } from '../../hooks/useMousePosition';

const LazyHeroScene = lazy(() =>
  import('../../three/Scene').then((mod) => ({ default: mod.HeroScene }))
);

interface HeroSectionProps {
  pointerRef: MutableRefObject<NormalizedPointer>;
  reducedMotion: boolean;
  lowPowerMode: boolean;
  isLightTheme: boolean;
  isMobile: boolean;
  isTablet: boolean;
  onOpenInspection: () => void;
}

export function HeroSection({
  pointerRef,
  reducedMotion,
  lowPowerMode,
  isLightTheme,
  isMobile,
  isTablet,
  onOpenInspection,
}: HeroSectionProps) {
  const [istTime, setIstTime] = useState<string>(() => formatISTTime());
  const [mount3D, setMount3D] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIstTime(formatISTTime());
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  // Defer WebGL hydration until after initial LCP/TBT window or immediate user interaction
  useEffect(() => {
    if (lowPowerMode) {
      setMount3D(false);
      return;
    }

    let mounted = false;
    const activate = () => {
      if (mounted) return;
      mounted = true;
      setMount3D(true);
    };

    const timer = window.setTimeout(activate, 900);
    window.addEventListener('pointerdown', activate, { once: true, passive: true });
    window.addEventListener('pointermove', activate, { once: true, passive: true });
    window.addEventListener('scroll', activate, { once: true, passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', activate);
      window.removeEventListener('pointermove', activate);
      window.removeEventListener('scroll', activate);
    };
  }, [lowPowerMode]);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-5 pt-24 pb-8 sm:px-8 lg:px-12 lg:pt-28 lg:pb-10"
    >
      {/* Top Technical Telemetry Strip */}
      <div
        data-hero-reveal
        className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="tech-label text-[var(--accent)]">01 / 07</span>
          <span className="tech-label text-[var(--text-primary)]">
            {PROFILE.technicalLabel}
          </span>
          <span className="hidden text-[var(--border)] sm:inline">/</span>
          <span className="tech-label text-[var(--text-secondary)]">
            {PROFILE.subLabel}
          </span>
        </div>

        <div className="flex items-center gap-2.5 text-[var(--text-secondary)]">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
            aria-hidden="true"
          />
          <span className="tech-label tabular-nums">IST {istTime}</span>
        </div>
      </div>

      {/* Main Asymmetrical Composition */}
      <div className="my-auto grid grid-cols-1 items-center gap-10 py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
        {/* Left: Oversized Typography & Introduction */}
        <div className="order-1 flex flex-col items-start lg:col-span-7">
          <p
            data-hero-reveal
            className="mb-4 text-base text-[var(--text-secondary)] sm:text-lg"
          >
            Digital craft &amp;{' '}
            <em className="font-serif-editorial text-xl text-[var(--text-primary)] sm:text-2xl">
              precision
            </em>{' '}
            engineering.
          </p>

          <h1
            id="hero-heading"
            data-hero-reveal
            className="display-hero text-[var(--text-primary)]"
          >
            <span className="block">{PROFILE.headlineTop}</span>
            <span className="block">
              {PROFILE.headlineBottom}
              <span className="text-[var(--accent)]">.</span>
            </span>
          </h1>

          <p
            data-hero-reveal
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {PROFILE.heroSupportingText}
          </p>

          {/* CTAs */}
          <div
            data-hero-reveal
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#work" variant="primary">
              <span>Explore My Work</span>
              <ArrowDownRight size={16} />
            </MagneticButton>

            <MagneticButton href="#about" variant="secondary">
              <span>About Me</span>
            </MagneticButton>
          </div>

          {/* Social Profiles */}
          <div
            data-hero-reveal
            className="mt-9 flex flex-wrap items-center gap-6 border-t border-[var(--border-subtle)] pt-5"
          >
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={14} className="text-[var(--accent)]" />
              </a>
            ))}
          </div>
        </div>

        {/* Right: Interactive 3D Mechanical Computational Core */}
        <div className="order-2 lg:col-span-5">
          <div className="relative h-[320px] w-full overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)]/55 sm:h-[390px] lg:h-[520px]">
            {/* Precision datum corner annotations */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-3.5 z-10 flex items-center justify-between"
            >
              <span className="tech-label text-[10px] text-[var(--text-muted)]">
                CORE // MECH-01
              </span>
              <span className="tech-label text-[10px] text-[var(--copper)]">
                TI-6AL-4V · CERAMIC
              </span>
            </div>

            {mount3D && !lowPowerMode ? (
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="tech-label text-[var(--text-muted)]">
                      Initializing 3D Core…
                    </span>
                  </div>
                }
              >
                <LazyHeroScene
                  pointerRef={pointerRef}
                  reducedMotion={reducedMotion}
                  lowPowerMode={lowPowerMode}
                  isLightTheme={isLightTheme}
                  isMobile={isMobile}
                  isTablet={isTablet}
                  onRequestInspect={onOpenInspection}
                />
              </Suspense>
            ) : (
              <div className="flex h-full w-full items-center justify-center p-6">
                <svg
                  role="img"
                  viewBox="0 0 360 360"
                  className="h-full max-h-[340px] w-full max-w-[340px]"
                  fill="none"
                  aria-label="Schematic preview of the computational core"
                >
                  <circle cx="180" cy="180" r="146" stroke="var(--border)" strokeWidth="1.5" />
                  <circle cx="180" cy="180" r="128" stroke="var(--text-secondary)" strokeWidth="1" strokeDasharray="4 6" />
                  <circle cx="180" cy="180" r="98" stroke="var(--copper)" strokeWidth="1.5" />
                  <polygon points="180,104 246,142 246,218 180,256 114,218 114,142" stroke="var(--text-primary)" strokeWidth="1.5" fill="var(--bg-secondary)" />
                  <circle cx="180" cy="180" r="34" stroke="var(--accent)" strokeWidth="3" />
                  <circle cx="180" cy="180" r="6" fill="var(--accent)" />
                </svg>
              </div>
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 bottom-3.5 z-10 flex items-center justify-between"
            >
              <span className="tech-label text-[10px] text-[var(--text-muted)]">
                POINTER-COUPLED INERTIA
              </span>
              <span className="tech-label text-[10px] text-[var(--text-muted)]">
                PHASE 02
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll & Section Indicator */}
      <div className="flex items-center justify-between border-t border-[var(--border)] pt-4 text-[var(--text-secondary)]">
        <a
          href="#core-experience"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget('#core-experience');
          }}
          className="group inline-flex items-center gap-3 no-underline transition-colors hover:text-[var(--text-primary)]"
        >
          <span className="tech-label">Scroll to disassemble</span>
          <span className="inline-block h-px w-8 bg-[var(--border)] transition-all duration-300 group-hover:w-14 group-hover:bg-[var(--accent)]" />
        </a>

        <span className="tech-label text-[var(--text-muted)]">
          Section 01 — Overview
        </span>
      </div>
    </section>
  );
}
