import { Component, type ReactNode } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function StaticSculptureFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <svg
        role="img"
        aria-label="Geometric schematic of mechanical computational core"
        viewBox="0 0 360 360"
        className="h-full max-h-[360px] w-full max-w-[360px]"
        fill="none"
      >
        <circle cx="180" cy="180" r="146" stroke="var(--border)" strokeWidth="1.5" />
        <circle
          cx="180"
          cy="180"
          r="128"
          stroke="var(--text-secondary)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="180" cy="180" r="98" stroke="var(--copper)" strokeWidth="1.5" />
        <polygon
          points="180,104 246,142 246,218 180,256 114,218 114,142"
          stroke="var(--text-primary)"
          strokeWidth="1.5"
          fill="var(--bg-secondary)"
        />
        <circle cx="180" cy="180" r="34" stroke="var(--accent)" strokeWidth="3" />
        <circle cx="180" cy="180" r="6" fill="var(--accent)" />
        <line x1="20" y1="180" x2="60" y2="180" stroke="var(--copper)" strokeWidth="1.5" />
        <line x1="300" y1="180" x2="340" y2="180" stroke="var(--copper)" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
