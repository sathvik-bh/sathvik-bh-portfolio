import { Suspense, useEffect, useRef, useState, type MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import { X } from 'lucide-react';
import { CORE_SUBSYSTEMS } from '../../animations/coreTimeline';
import type { NormalizedPointer } from '../../hooks/useMousePosition';
import { useAdaptiveQuality } from '../../hooks/useAdaptiveQuality';
import { ExplodedView } from '../../three/ExplodedView';
import { checkWebGLAvailable } from '../../three/QualityManager';
import {
  StaticSculptureFallback,
  WebGLErrorBoundary,
} from '../../three/WebGLFallback';
import type { ProjectedAnchor } from '../../three/CoreAssembly';

interface InspectionModeProps {
  open: boolean;
  onClose: () => void;
  pointerRef: MutableRefObject<NormalizedPointer>;
  reducedMotion: boolean;
  isLightTheme: boolean;
  isMobile: boolean;
  isTablet: boolean;
}

export function InspectionMode({
  open,
  onClose,
  pointerRef,
  reducedMotion,
  isLightTheme,
  isMobile,
  isTablet,
}: InspectionModeProps) {
  const [explodeFactor, setExplodeFactor] = useState(0.75);
  const [selectedSubsystem, setSelectedSubsystem] = useState<number>(0);
  const [webglReady] = useState<boolean>(checkWebGLAvailable);

  const hoveredRef = useRef(true);
  const scrollProgressRef = useRef(0);
  const explosionProgressRef = useRef(0.75);
  const anchorsRef = useRef<ProjectedAnchor[]>([]);
  const savedScrollYRef = useRef(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { profile, reportFrameDelta } = useAdaptiveQuality(isMobile, reducedMotion);

  // Save & restore scroll position and handle Escape key
  useEffect(() => {
    if (!open) return;
    savedScrollYRef.current = window.scrollY;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      window.scrollTo({ top: savedScrollYRef.current, behavior: 'auto' });
    };
  }, [open, onClose]);

  useEffect(() => {
    explosionProgressRef.current = explodeFactor;
  }, [explodeFactor]);

  if (!open) return null;

  const activeInfo = CORE_SUBSYSTEMS[selectedSubsystem] ?? CORE_SUBSYSTEMS[0];
  const fallback = <StaticSculptureFallback />;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Computational Core Inspection Mode"
      className="fixed inset-0 z-[85] flex flex-col bg-[var(--bg-primary)]/96 backdrop-blur-md"
    >
      {/* Top Studio Control Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="tech-label text-[var(--accent)]">
            INSPECTION MODE // CORE-01
          </span>
          <span className="hidden text-[var(--border)] sm:inline">/</span>
          <span className="tech-label hidden text-[var(--text-secondary)] sm:inline">
            DRAG TO ORBIT · SCROLL TO ZOOM · CLICK COMPONENTS
          </span>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Exit inspection mode"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <span>Close (Esc)</span>
          <X size={15} />
        </button>
      </div>

      {/* Main Split Inspection Workspace */}
      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12">
        {/* 3D Orbit Canvas */}
        <div
          data-cursor="drag"
          className="relative min-h-[320px] border-b border-[var(--border)] lg:col-span-8 lg:border-r lg:border-b-0"
        >
          {!webglReady ? (
            fallback
          ) : (
            <WebGLErrorBoundary fallback={fallback}>
              <Suspense fallback={fallback}>
                <Canvas
                  frameloop="demand"
                  dpr={profile.dpr}
                  camera={{ fov: 38, near: 0.1, far: 40, position: [0.55, 0.35, 5.15] }}
                  gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: 'high-performance',
                  }}
                  style={{ width: '100%', height: '100%' }}
                >
                  <ExplodedView
                    pointerRef={pointerRef}
                    hoveredRef={hoveredRef}
                    scrollProgressRef={scrollProgressRef}
                    explosionProgressRef={explosionProgressRef}
                    anchorsOutRef={anchorsRef}
                    reducedMotion={reducedMotion}
                    isLightTheme={isLightTheme}
                    isMobile={isMobile}
                    isTablet={isTablet}
                    active={open}
                    quality={profile}
                    inspectionMode
                    selectedSubsystem={selectedSubsystem}
                    onSelectSubsystem={setSelectedSubsystem}
                    reportFrameDelta={reportFrameDelta}
                  />
                </Canvas>
              </Suspense>
            </WebGLErrorBoundary>
          )}

          {/* Separation Slider Overlay */}
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-[var(--border)] bg-[var(--bg-primary)]/90 px-4 py-3 backdrop-blur-sm sm:inset-x-6">
            <label
              htmlFor="core-explode-slider"
              className="tech-label text-[11px] text-[var(--text-secondary)]"
            >
              Explosion Separation: {Math.round(explodeFactor * 100)}%
            </label>

            <div className="flex flex-1 items-center gap-3 sm:max-w-xs">
              <button
                type="button"
                onClick={() => setExplodeFactor(0)}
                className="tech-label text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                Assembled
              </button>
              <input
                id="core-explode-slider"
                type="range"
                min={0}
                max={100}
                value={Math.round(explodeFactor * 100)}
                onChange={(e) => setExplodeFactor(Number(e.target.value) / 100)}
                className="w-full accent-[var(--accent)]"
              />
              <button
                type="button"
                onClick={() => setExplodeFactor(1)}
                className="tech-label text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                Exploded
              </button>
            </div>
          </div>
        </div>

        {/* Subsystem Dossier & Keyboard Selector */}
        <aside className="flex flex-col justify-between overflow-y-auto p-5 sm:p-7 lg:col-span-4">
          <div>
            <span className="tech-label text-[var(--text-muted)]">
              SELECT SUBSYSTEM
            </span>

            <div className="mt-3 grid grid-cols-1 gap-2">
              {CORE_SUBSYSTEMS.map((sub, idx) => {
                const active = selectedSubsystem === idx;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSelectedSubsystem(idx)}
                    aria-pressed={active}
                    className={`flex items-center justify-between rounded-[4px] border px-3.5 py-2.5 text-left transition-colors ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                        : 'border-[var(--border)] bg-[var(--bg-secondary)]/55 text-[var(--text-secondary)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="tech-label text-[11px]">
                      <span className="text-[var(--accent)]">{sub.code}</span> —{' '}
                      {sub.label}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                      {active ? 'ACTIVE' : 'INSPECT'}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeInfo && (
              <div className="mt-7 border-t border-[var(--border)] pt-6">
                <span className="tech-label text-[var(--copper)]">
                  {activeInfo.materialNote}
                </span>
                <h3 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">
                  {activeInfo.label}
                </h3>
                <p className="mt-1 font-mono-tech text-xs text-[var(--accent)]">
                  {activeInfo.interest}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeInfo.description}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
            <span className="tech-label text-[10px] text-[var(--text-muted)]">
              QUALITY PROFILE: {profile.tier} · PRESS ESC TO RETURN
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
