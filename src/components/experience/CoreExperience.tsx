import { lazy, Suspense, useEffect, useRef, useState, type MutableRefObject } from 'react';
import { ArrowDownRight, Maximize2 } from 'lucide-react';
import { CORE_STAGES } from '../../animations/coreTimeline';
import { bindExplodedTimeline } from '../../animations/explodedTimeline';
import type { NormalizedPointer } from '../../hooks/useMousePosition';
import { useVisibility } from '../../hooks/useVisibility';
import { useAdaptiveQuality } from '../../hooks/useAdaptiveQuality';
import { checkWebGLAvailable } from '../../three/QualityManager';
import { StaticSculptureFallback } from '../../three/WebGLFallback';
import type { ProjectedAnchor } from '../../three/CoreAssembly';
import { scrollToTarget } from '../../utils/scrollEngine';
import { ExperienceContent } from './ExperienceContent';
import { TechnicalAnnotations } from './TechnicalAnnotations';

const LazyCoreCanvas = lazy(() =>
  import('./CoreExperienceCanvas').then((mod) => ({
    default: mod.CoreExperienceCanvas,
  }))
);

interface CoreExperienceProps {
  pointerRef: MutableRefObject<NormalizedPointer>;
  reducedMotion: boolean;
  lowPowerMode: boolean;
  isLightTheme: boolean;
  isMobile: boolean;
  isTablet: boolean;
  inspectionOpen: boolean;
  onOpenInspection: () => void;
}

export function CoreExperience({
  pointerRef,
  reducedMotion,
  lowPowerMode,
  isLightTheme,
  isMobile,
  isTablet,
  inspectionOpen,
  onOpenInspection,
}: CoreExperienceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const explosionProgressRef = useRef(0);
  const hoveredRef = useRef(false);
  const anchorsRef = useRef<ProjectedAnchor[]>([]);

  const [stageIndex, setStageIndex] = useState(0);
  const [webglReady] = useState<boolean>(checkWebGLAvailable);

  const { inViewport, isActive } = useVisibility(sectionRef, '350px 0px');
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (inViewport) setHasEntered(true);
  }, [inViewport]);

  const { profile, reportFrameDelta } = useAdaptiveQuality(
    isMobile,
    reducedMotion || lowPowerMode
  );

  useEffect(() => {
    return bindExplodedTimeline({
      sectionEl: sectionRef.current,
      progressBarEl: progressBarRef.current,
      reducedMotion: reducedMotion || lowPowerMode,
      isMobile,
      onProgress: (p) => {
        scrollProgressRef.current = p;
      },
      onStageChange: (idx) => {
        setStageIndex(idx);
      },
    });
  }, [reducedMotion, lowPowerMode, isMobile]);

  const activeStage = CORE_STAGES[stageIndex] ?? CORE_STAGES[0];
  const shouldRenderCanvas = isActive && !inspectionOpen && !lowPowerMode;
  const fallback = <StaticSculptureFallback />;

  // Mobile, Reduced-Motion & Low-Power accessible unpinned layout (no scroll-jacking, 0 GPU load in Eco mode)
  if (isMobile || reducedMotion || lowPowerMode) {
    return (
      <section
        ref={sectionRef}
        id="core-experience"
        aria-label="Computational core mechanical anatomy"
        className="mx-auto max-w-[1440px] border-t border-[var(--border)] px-5 py-16 sm:px-8"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <span className="tech-label text-[var(--accent)]">
            01B // CORE ANATOMY
          </span>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('#about');
            }}
            className="tech-label inline-flex items-center gap-1.5 text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
          >
            <span>Skip to About</span>
            <ArrowDownRight size={13} />
          </a>
        </div>

        {/* Compact Static/Lightweight Core Preview */}
        <div className="mb-10 flex flex-col gap-4 rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)]/55 p-4">
          <div className="h-[260px] w-full">
            {!webglReady || reducedMotion || lowPowerMode || !hasEntered ? (
              fallback
            ) : (
              <Suspense fallback={fallback}>
                <LazyCoreCanvas
                  pointerRef={pointerRef}
                  hoveredRef={hoveredRef}
                  scrollProgressRef={scrollProgressRef}
                  explosionProgressRef={explosionProgressRef}
                  anchorsRef={anchorsRef}
                  reducedMotion={reducedMotion}
                  isLightTheme={isLightTheme}
                  isMobile={isMobile}
                  isTablet={isTablet}
                  shouldRenderCanvas={shouldRenderCanvas}
                  profile={profile}
                  fallback={fallback}
                  cameraZ={6.4}
                  powerPreference="low-power"
                  onSelectSubsystem={() => {}}
                  reportFrameDelta={reportFrameDelta}
                />
              </Suspense>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
            <span className="tech-label text-[10px] text-[var(--text-muted)]">
              COMPUTATIONAL CORE // {profile.tier}
            </span>
            <button
              type="button"
              onClick={onOpenInspection}
              className="tech-label inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-1.5 text-[10px] text-[var(--text-primary)]"
            >
              <Maximize2 size={12} />
              <span>Explore the core</span>
            </button>
          </div>
        </div>

        {/* Clean Readable Stages */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {CORE_STAGES.map((stage) => (
            <article
              key={stage.index}
              className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)]/40 p-5"
            >
              <span className="tech-label text-[10px] text-[var(--accent)]">
                {stage.eyebrow}
              </span>
              <h2 className="mt-2 text-xl font-semibold text-[var(--text-primary)]">
                {stage.heading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {stage.summary}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {stage.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="core-experience"
      aria-label="Scroll-driven mechanical disassembly of the computational core"
      className="relative border-t border-[var(--border)]"
      style={{ height: isTablet ? '340svh' : '420svh' }}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[var(--bg-primary)]">
        {/* Full-Stage 3D Mechanical Assembly Canvas (lazy-mounted on approach) */}
        <div
          data-cursor="explore"
          onPointerEnter={() => {
            hoveredRef.current = true;
          }}
          onPointerLeave={() => {
            hoveredRef.current = false;
          }}
          onClick={onOpenInspection}
          className="absolute inset-0 z-10 cursor-pointer"
        >
          {!webglReady || !hasEntered ? (
            fallback
          ) : (
            <Suspense fallback={fallback}>
              <LazyCoreCanvas
                pointerRef={pointerRef}
                hoveredRef={hoveredRef}
                scrollProgressRef={scrollProgressRef}
                explosionProgressRef={explosionProgressRef}
                anchorsRef={anchorsRef}
                reducedMotion={reducedMotion}
                isLightTheme={isLightTheme}
                isMobile={isMobile}
                isTablet={isTablet}
                shouldRenderCanvas={shouldRenderCanvas}
                profile={profile}
                fallback={fallback}
                cameraZ={5.85}
                powerPreference="high-performance"
                onSelectSubsystem={() => onOpenInspection()}
                reportFrameDelta={reportFrameDelta}
              />
            </Suspense>
          )}
        </div>

        {/* World-to-screen Engineering Blueprint Annotations */}
        <TechnicalAnnotations
          anchorsRef={anchorsRef}
          scrollProgressRef={scrollProgressRef}
          activeSubsystems={activeStage?.activeSubsystems ?? []}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />

        {/* Editorial Storytelling Foreground */}
        {activeStage && (
          <ExperienceContent
            activeStage={activeStage}
            onOpenInspection={onOpenInspection}
            progressBarRef={progressBarRef}
          />
        )}
      </div>
    </section>
  );
}
