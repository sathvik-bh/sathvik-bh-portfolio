import { useEffect, useRef, type MutableRefObject } from 'react';
import { CORE_SUBSYSTEMS } from '../../animations/coreTimeline';
import { onFrame } from '../../utils/scrollEngine';
import type { ProjectedAnchor } from '../../three/CoreAssembly';

interface TechnicalAnnotationsProps {
  anchorsRef: MutableRefObject<ProjectedAnchor[]>;
  scrollProgressRef: MutableRefObject<number>;
  activeSubsystems: readonly number[];
  reducedMotion: boolean;
  isMobile: boolean;
}

// Deterministic non-overlapping label positions in normalized stage coordinates (right side of stage)
const CALLOUT_OFFSETS = [
  { lx: 0.44, ly: 0.19, align: 'left' as const },  // 01 — STRUCTURAL FRAME (upper mid-left of 3D zone)
  { lx: 0.94, ly: 0.22, align: 'right' as const }, // 02 — LOGIC ASSEMBLY (upper right)
  { lx: 0.45, ly: 0.78, align: 'left' as const },  // 03 — CONNECTION MATRIX (lower mid-left of 3D zone)
  { lx: 0.94, ly: 0.76, align: 'right' as const }, // 04 — COMPUTATIONAL CORE (lower right)
];

export function TechnicalAnnotations({
  anchorsRef,
  scrollProgressRef,
  activeSubsystems,
  reducedMotion,
  isMobile,
}: TechnicalAnnotationsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(SVGPolylineElement | null)[]>([]);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (isMobile || reducedMotion) return;

    return onFrame(() => {
      const container = containerRef.current;
      if (!container) return;

      const p = scrollProgressRef.current;
      // Show blueprint callouts during exploded stages (15% - 90%)
      const inRange = p >= 0.14 && p <= 0.91;
      container.style.opacity = inRange ? '1' : '0';
      if (!inRange) return;

      const rect = container.getBoundingClientRect();
      const anchors = anchorsRef.current;
      if (!anchors || anchors.length === 0) return;

      CORE_SUBSYSTEMS.forEach((_, idx) => {
        const anchor = anchors[idx];
        const cfg = CALLOUT_OFFSETS[idx];
        const line = lineRefs.current[idx];
        const dot = dotRefs.current[idx];
        const label = labelRefs.current[idx];
        if (!anchor || !cfg || !line || !dot || !label) return;

        if (!anchor.visible) {
          line.style.opacity = '0';
          dot.style.opacity = '0';
          label.style.opacity = '0';
          return;
        }

        const isHighlighted = activeSubsystems.includes(idx);
        const targetX = rect.width * cfg.lx;
        const targetY = rect.height * cfg.ly;
        const elbowX =
          cfg.align === 'right' ? targetX - 42 : targetX + 42;

        dot.setAttribute('cx', anchor.x.toFixed(1));
        dot.setAttribute('cy', anchor.y.toFixed(1));
        line.setAttribute(
          'points',
          `${anchor.x.toFixed(1)},${anchor.y.toFixed(1)} ${elbowX.toFixed(1)},${targetY.toFixed(1)} ${targetX.toFixed(1)},${targetY.toFixed(1)}`
        );

        const opacity = isHighlighted ? '1' : '0.32';
        line.style.opacity = opacity;
        dot.style.opacity = opacity;
        label.style.opacity = opacity;
        label.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0) translate(${cfg.align === 'right' ? '-100%' : '0%'}, -115%)`;
      });
    });
  }, [anchorsRef, scrollProgressRef, activeSubsystems, reducedMotion, isMobile]);

  if (isMobile || reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 hidden opacity-0 transition-opacity duration-300 md:block"
    >
      <svg className="h-full w-full" fill="none">
        {CORE_SUBSYSTEMS.map((sub, idx) => {
          const isHighlighted = activeSubsystems.includes(idx);
          return (
            <g key={sub.id}>
              <polyline
                ref={(el) => {
                  lineRefs.current[idx] = el;
                }}
                stroke={isHighlighted ? 'var(--accent)' : 'var(--border)'}
                strokeWidth={isHighlighted ? '1.35' : '1'}
                strokeDasharray={isHighlighted ? 'none' : '3 4'}
              />
              <circle
                ref={(el) => {
                  dotRefs.current[idx] = el;
                }}
                r={isHighlighted ? '4' : '3'}
                fill={isHighlighted ? 'var(--accent)' : 'var(--text-secondary)'}
                stroke="var(--bg-primary)"
                strokeWidth="1.5"
              />
            </g>
          );
        })}
      </svg>

      {CORE_SUBSYSTEMS.map((sub, idx) => {
        const isHighlighted = activeSubsystems.includes(idx);
        return (
          <div
            key={sub.id}
            ref={(el) => {
              labelRefs.current[idx] = el;
            }}
            className="absolute top-0 left-0 will-change-transform"
          >
            <div
              className={`rounded-[4px] border px-2.5 py-1 backdrop-blur-sm transition-colors duration-200 ${
                isHighlighted
                  ? 'border-[var(--accent)] bg-[var(--bg-primary)]/90 text-[var(--text-primary)]'
                  : 'border-[var(--border)] bg-[var(--bg-primary)]/75 text-[var(--text-secondary)]'
              }`}
            >
              <span className="tech-label block text-[10px] whitespace-nowrap">
                <span className="text-[var(--accent)]">{sub.code}</span> — {sub.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
