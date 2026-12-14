import type { MutableRefObject } from 'react';
import type { NormalizedPointer } from '../hooks/useMousePosition';
import { CoreAssembly } from './CoreAssembly';
import { QUALITY_PROFILES, type QualityProfile } from './QualityManager';

interface MechanicalCoreProps {
  pointerRef: MutableRefObject<NormalizedPointer>;
  hoveredRef: MutableRefObject<boolean>;
  explosionProgressRef?: MutableRefObject<number>;
  reducedMotion: boolean;
  isLightTheme: boolean;
  quality?: QualityProfile;
  isMobile?: boolean;
}

/**
 * Hero-scoped wrapper around CoreAssembly preserving Phase 1's explosionProgressRef contract.
 */
export function MechanicalCore({
  pointerRef,
  hoveredRef,
  explosionProgressRef,
  reducedMotion,
  isLightTheme,
  quality = QUALITY_PROFILES.BALANCED,
  isMobile = false,
}: MechanicalCoreProps) {
  return (
    <CoreAssembly
      pointerRef={pointerRef}
      hoveredRef={hoveredRef}
      explosionProgressRef={explosionProgressRef}
      reducedMotion={reducedMotion}
      isLightTheme={isLightTheme}
      quality={quality}
      baseScale={0.88}
      isMobile={isMobile}
    />
  );
}
