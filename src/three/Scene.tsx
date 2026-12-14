import { Suspense, useRef, useState, type MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import type { NormalizedPointer } from '../hooks/useMousePosition';
import { useVisibility } from '../hooks/useVisibility';
import { useAdaptiveQuality } from '../hooks/useAdaptiveQuality';
import { checkWebGLAvailable } from './QualityManager';
import { MechanicalCore } from './MechanicalCore';
import { StudioLighting } from './StudioLighting';
import { CameraRig } from './CameraRig';
import { InteractionController } from './InteractionController';
import { StaticSculptureFallback, WebGLErrorBoundary } from './WebGLFallback';

interface SceneProps {
  pointerRef: MutableRefObject<NormalizedPointer>;
  reducedMotion: boolean;
  lowPowerMode?: boolean;
  isLightTheme: boolean;
  isMobile: boolean;
  isTablet: boolean;
  onRequestInspect?: () => void;
}

export function HeroScene({
  pointerRef,
  reducedMotion,
  lowPowerMode = false,
  isLightTheme,
  isMobile,
  isTablet,
  onRequestInspect,
}: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(false);
  const explosionProgressRef = useRef(0);
  const [webglReady] = useState<boolean>(checkWebGLAvailable);
  const [isHovered, setIsHovered] = useState(false);

  const { isActive } = useVisibility(containerRef, '40px 0px');
  const { profile, reportFrameDelta } = useAdaptiveQuality(
    isMobile,
    reducedMotion || lowPowerMode
  );

  const shouldRenderWebGL = webglReady && !lowPowerMode;
  const frameloop = isActive ? 'demand' : 'never';
  const fallback = <StaticSculptureFallback />;

  return (
    <div
      ref={containerRef}
      data-cursor={onRequestInspect ? 'explore' : undefined}
      className="relative h-full w-full select-none"
      onPointerEnter={() => {
        hoveredRef.current = true;
        setIsHovered(true);
      }}
      onPointerLeave={() => {
        hoveredRef.current = false;
        setIsHovered(false);
      }}
      onClick={onRequestInspect}
    >
      {!shouldRenderWebGL ? (
        fallback
      ) : (
        <WebGLErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              frameloop={frameloop}
              dpr={profile.dpr}
              camera={{ fov: 38, near: 0.1, far: 40, position: [0, 0.08, 5.35] }}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance',
              }}
              style={{ width: '100%', height: '100%' }}
            >
              <InteractionController
                active={isActive}
                reducedMotion={reducedMotion}
                idleFps={profile.idleFps}
                reportFrameDelta={reportFrameDelta}
              />
              <CameraRig isMobile={isMobile} isTablet={isTablet} />
              <StudioLighting
                isLightTheme={isLightTheme}
                envResolution={profile.envResolution}
                shadowResolution={profile.shadowResolution}
              />
              <MechanicalCore
                pointerRef={pointerRef}
                hoveredRef={hoveredRef}
                explosionProgressRef={explosionProgressRef}
                reducedMotion={reducedMotion}
                isLightTheme={isLightTheme}
                quality={profile}
                isMobile={isMobile}
              />
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>
      )}

      {/* Desktop contextual hover pill */}
      {onRequestInspect && !isMobile && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRequestInspect();
          }}
          className={`tech-label absolute bottom-10 left-1/2 z-20 -translate-x-1/2 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/90 px-4 py-1.5 text-[10px] text-[var(--text-primary)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0 pointer-events-none'
          }`}
        >
          Explore the core
        </button>
      )}
    </div>
  );
}
