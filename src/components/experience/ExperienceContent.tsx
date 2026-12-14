import { ArrowDownRight, Maximize2 } from 'lucide-react';
import { CORE_STAGES, type CoreStage } from '../../animations/coreTimeline';
import { scrollToTarget } from '../../utils/scrollEngine';

interface ExperienceContentProps {
  activeStage: CoreStage;
  onOpenInspection: () => void;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
}

export function ExperienceContent({
  activeStage,
  onOpenInspection,
  progressBarRef,
}: ExperienceContentProps) {
  return (
    <div className="pointer-events-none relative z-30 flex h-full w-full flex-col justify-between px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
      {/* Top Bar: Sequence Header + Skip to About */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3.5">
        <div className="flex items-center gap-3">
          <span className="tech-label text-[var(--accent)]">
            01B // CORE ANATOMY
          </span>
          <span className="hidden h-px w-6 bg-[var(--border)] sm:inline-block" />
          <span className="tech-label hidden text-[var(--text-muted)] sm:inline">
            SCROLL-SYNCHRONIZED DISASSEMBLY
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenInspection}
            className="tech-label inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/85 px-3.5 py-1.5 text-[10px] text-[var(--text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Maximize2 size={12} />
            <span>Explore the core</span>
          </button>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('#about');
            }}
            className="tech-label inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/85 px-3.5 py-1.5 text-[10px] text-[var(--text-secondary)] no-underline backdrop-blur-sm transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
          >
            <span>Skip to About</span>
            <ArrowDownRight size={12} />
          </a>
        </div>
      </div>

      {/* Left Editorial Stage Panel */}
      <div className="my-auto max-w-md">
        <div
          key={activeStage.index}
          className="pointer-events-auto rounded-[6px] border border-[var(--border)] bg-[var(--bg-primary)]/86 p-6 backdrop-blur-md transition-opacity duration-300 sm:p-7"
        >
          <span className="tech-label text-[var(--accent)]">
            {activeStage.eyebrow}
          </span>

          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-[2.15rem] lg:leading-[1.12]">
            {activeStage.heading}
          </h2>

          <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {activeStage.summary}
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {activeStage.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-primary)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Stage Telemetry & Continuous Scrub Progress */}
      <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {CORE_STAGES.map((stage) => {
              const isCurrent = stage.index === activeStage.index;
              return (
                <span
                  key={stage.index}
                  aria-hidden="true"
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'w-7 bg-[var(--accent)]'
                      : 'w-2 bg-[var(--border)]'
                  }`}
                />
              );
            })}
          </div>

          <span className="tech-label text-[10px] text-[var(--text-muted)]">
            STAGE 0{activeStage.index + 1} / 0{CORE_STAGES.length} · SCROLL TO EXPLODE / REVERSE TO REASSEMBLE
          </span>
        </div>

        <div className="h-[2px] w-full overflow-hidden bg-[var(--border)]">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-[var(--accent)]"
          />
        </div>
      </div>
    </div>
  );
}
