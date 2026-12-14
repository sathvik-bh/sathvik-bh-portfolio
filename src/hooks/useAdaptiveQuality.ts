import { useCallback, useEffect, useRef, useState } from 'react';
import {
  detectInitialQualityTier,
  downgradeQualityTier,
  QUALITY_PROFILES,
  type QualityProfile,
  type QualityTier,
} from '../three/QualityManager';

export function useAdaptiveQuality(isMobile: boolean, reducedMotion: boolean) {
  const [tier, setTier] = useState<QualityTier>(() =>
    detectInitialQualityTier(isMobile, reducedMotion)
  );
  const slowFramesRef = useRef(0);

  useEffect(() => {
    setTier(detectInitialQualityTier(isMobile, reducedMotion));
  }, [isMobile, reducedMotion]);

  const reportFrameDelta = useCallback((deltaSeconds: number) => {
    // Only step down if genuine sustained frame drops occur outside software-throttled tabs
    if (deltaSeconds > 0.065) {
      slowFramesRef.current += 1;
      if (slowFramesRef.current > 24) {
        slowFramesRef.current = 0;
        setTier((prev) => downgradeQualityTier(prev));
      }
    } else {
      slowFramesRef.current = Math.max(0, slowFramesRef.current - 1);
    }
  }, []);

  const profile: QualityProfile = QUALITY_PROFILES[tier];

  return {
    tier,
    profile,
    setTier,
    reportFrameDelta,
  };
}
