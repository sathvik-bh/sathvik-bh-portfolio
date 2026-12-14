export type QualityTier = 'LOW' | 'BALANCED' | 'HIGH';

export interface QualityProfile {
  readonly tier: QualityTier;
  readonly dpr: [number, number];
  readonly ringSegments: number;
  readonly bevelSegments: number;
  readonly envResolution: number;
  readonly shadowResolution: number;
  readonly tickCount: number;
  readonly fastenerCount: number;
  readonly idleFps: number;
}

export const QUALITY_PROFILES: Record<QualityTier, QualityProfile> = {
  LOW: {
    tier: 'LOW',
    dpr: [1, 1.1],
    ringSegments: 32,
    bevelSegments: 1,
    envResolution: 32,
    shadowResolution: 0,
    tickCount: 16,
    fastenerCount: 6,
    idleFps: 20,
  },
  BALANCED: {
    tier: 'BALANCED',
    dpr: [1, 1.45],
    ringSegments: 44,
    bevelSegments: 2,
    envResolution: 64,
    shadowResolution: 128,
    tickCount: 24,
    fastenerCount: 8,
    idleFps: 30,
  },
  HIGH: {
    tier: 'HIGH',
    dpr: [1, 1.75],
    ringSegments: 64,
    bevelSegments: 3,
    envResolution: 128,
    shadowResolution: 256,
    tickCount: 32,
    fastenerCount: 12,
    idleFps: 45,
  },
};

export function detectInitialQualityTier(isMobile: boolean, reducedMotion: boolean): QualityTier {
  if (reducedMotion || isMobile) return 'LOW';
  if (typeof navigator === 'undefined') return 'BALANCED';

  const cores = navigator.hardwareConcurrency ?? 4;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;

  if (cores <= 4 || mem <= 4) return 'LOW';
  if (cores >= 8 && mem >= 8) return 'BALANCED';
  return 'BALANCED';
}

export function downgradeQualityTier(tier: QualityTier): QualityTier {
  if (tier === 'HIGH') return 'BALANCED';
  return 'LOW';
}

export function checkWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}
