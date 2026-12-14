import { Suspense, type MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import type { NormalizedPointer } from '../../hooks/useMousePosition';
import { ExplodedView } from '../../three/ExplodedView';
import { WebGLErrorBoundary } from '../../three/WebGLFallback';
import type { ProjectedAnchor } from '../../three/CoreAssembly';
import type { QualityProfile } from '../../three/QualityManager';

interface CoreExperienceCanvasProps {
  pointerRef: MutableRefObject<NormalizedPointer>;
  hoveredRef: MutableRefObject<boolean>;
  scrollProgressRef: MutableRefObject<number>;
  explosionProgressRef: MutableRefObject<number>;
  anchorsRef: MutableRefObject<ProjectedAnchor[]>;
  reducedMotion: boolean;
  isLightTheme: boolean;
  isMobile: boolean;
  isTablet: boolean;
  shouldRenderCanvas: boolean;
  profile: QualityProfile;
  fallback: React.ReactNode;
  cameraZ: number;
  powerPreference: 'high-performance' | 'low-power';
  onSelectSubsystem: () => void;
  reportFrameDelta: (delta: number) => void;
}

export function CoreExperienceCanvas({
  pointerRef,
  hoveredRef,
  scrollProgressRef,
  explosionProgressRef,
  anchorsRef,
  reducedMotion,
  isLightTheme,
  isMobile,
  isTablet,
  shouldRenderCanvas,
  profile,
  fallback,
  cameraZ,
  powerPreference,
  onSelectSubsystem,
  reportFrameDelta,
}: CoreExperienceCanvasProps) {
  return (
    <WebGLErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <Canvas
          frameloop={shouldRenderCanvas ? 'demand' : 'never'}
          dpr={profile.dpr}
          camera={{ fov: 38, near: 0.1, far: 40, position: [0, 0.08, cameraZ] }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference,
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
            active={shouldRenderCanvas}
            quality={profile}
            inspectionMode={false}
            selectedSubsystem={null}
            onSelectSubsystem={onSelectSubsystem}
            reportFrameDelta={reportFrameDelta}
          />
        </Canvas>
      </Suspense>
    </WebGLErrorBoundary>
  );
}
