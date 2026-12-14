import { useEffect, useRef, type MutableRefObject } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import type { NormalizedPointer } from '../hooks/useMousePosition';
import { CoreAssembly, type ProjectedAnchor } from './CoreAssembly';
import { StudioLighting } from './StudioLighting';
import { InteractionController } from './InteractionController';
import type { QualityProfile } from './QualityManager';

interface ExplodedViewProps {
  pointerRef: MutableRefObject<NormalizedPointer>;
  hoveredRef: MutableRefObject<boolean>;
  scrollProgressRef: MutableRefObject<number>;
  explosionProgressRef: MutableRefObject<number>;
  anchorsOutRef: MutableRefObject<ProjectedAnchor[]>;
  reducedMotion: boolean;
  isLightTheme: boolean;
  isMobile: boolean;
  isTablet: boolean;
  active: boolean;
  quality: QualityProfile;
  inspectionMode: boolean;
  selectedSubsystem: number | null;
  onSelectSubsystem: (index: number) => void;
  reportFrameDelta: (delta: number) => void;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (t: number) => t * t * (3 - 2 * t);
const range01 = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));

function ExplodedCameraRig({
  scrollProgressRef,
  inspectionMode,
  isMobile,
  isTablet,
}: {
  scrollProgressRef: MutableRefObject<number>;
  inspectionMode: boolean;
  isMobile: boolean;
  isTablet: boolean;
}) {
  const { camera } = useThree();
  const baseZ = isMobile ? 6.6 : isTablet ? 6.2 : 5.85;

  useEffect(() => {
    if (inspectionMode) {
      camera.position.set(0.55, 0.35, 5.15);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    }
  }, [camera, inspectionMode]);

  useFrame((_, rawDelta) => {
    if (inspectionMode) return;
    const dt = Math.min(rawDelta, 0.05);
    const alpha = Math.min(1, 1 - Math.exp(-8 * dt));
    const p = scrollProgressRef.current;

    // Restrained cinematic camera glide across stages 1-6
    const pushIn = smoothstep(range01(p, 0.05, 0.35)) * 0.35;
    const pullBackForExplode = smoothstep(range01(p, 0.38, 0.82)) * 0.95;
    const reassembleReturn = smoothstep(range01(p, 0.88, 1.0)) * 0.6;

    const targetZ = baseZ - pushIn + pullBackForExplode - reassembleReturn;
    const targetX = isMobile ? 0 : Math.sin(p * Math.PI) * 0.45;
    const targetY = 0.08 + Math.sin(p * Math.PI * 1.5) * 0.18;

    camera.position.x += (targetX - camera.position.x) * alpha;
    camera.position.y += (targetY - camera.position.y) * alpha;
    camera.position.z += (targetZ - camera.position.z) * alpha;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export function ExplodedView({
  pointerRef,
  hoveredRef,
  scrollProgressRef,
  explosionProgressRef,
  anchorsOutRef,
  reducedMotion,
  isLightTheme,
  isMobile,
  isTablet,
  active,
  quality,
  inspectionMode,
  selectedSubsystem,
  onSelectSubsystem,
  reportFrameDelta,
}: ExplodedViewProps) {
  const controlsRef = useRef(null);

  return (
    <>
      <InteractionController
        active={active}
        reducedMotion={reducedMotion}
        idleFps={inspectionMode ? 45 : quality.idleFps}
        reportFrameDelta={reportFrameDelta}
        driveTriggerRef={scrollProgressRef}
      />

      <ExplodedCameraRig
        scrollProgressRef={scrollProgressRef}
        inspectionMode={inspectionMode}
        isMobile={isMobile}
        isTablet={isTablet}
      />

      <StudioLighting
        isLightTheme={isLightTheme}
        envResolution={quality.envResolution}
        shadowResolution={quality.shadowResolution}
        shadowY={-2.25}
      />

      <CoreAssembly
        pointerRef={pointerRef}
        hoveredRef={hoveredRef}
        explosionProgressRef={explosionProgressRef}
        scrollStageProgressRef={scrollProgressRef}
        anchorsOutRef={anchorsOutRef}
        reducedMotion={reducedMotion}
        isLightTheme={isLightTheme}
        quality={quality}
        baseScale={isMobile ? 0.74 : 0.8}
        inspectionMode={inspectionMode}
        selectedSubsystem={selectedSubsystem}
        onSelectSubsystem={onSelectSubsystem}
        isMobile={isMobile}
      />

      {inspectionMode && (
        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableDamping
          dampingFactor={0.07}
          minDistance={3.5}
          maxDistance={8.2}
          minPolarAngle={Math.PI * 0.2}
          maxPolarAngle={Math.PI * 0.8}
        />
      )}
    </>
  );
}
