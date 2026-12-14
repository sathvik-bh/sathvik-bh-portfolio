import { ArrowLeft } from 'lucide-react';
import { Monogram } from './Monogram';

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-5 py-10 sm:px-8 lg:px-12">
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
        <a
          href="/"
          className="inline-flex items-center gap-3 text-[var(--text-primary)] no-underline"
        >
          <Monogram size={34} />
          <span className="tech-label text-[var(--text-secondary)]">
            Sathvik B H
          </span>
        </a>
        <span className="tech-label text-[var(--accent)]">STATUS // 404</span>
      </div>

      <div className="my-auto max-w-2xl py-16">
        <span className="tech-label text-[var(--accent)]">
          ERROR 404 // ROUTE NOT FOUND
        </span>
        <h1 className="display-hero mt-4 text-[var(--text-primary)]">
          Off the{' '}
          <em className="font-serif-editorial font-normal text-[var(--accent)]">
            blueprint
          </em>
          .
        </h1>
        <p className="mt-6 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          The requested path does not exist on this portfolio. Return to the
          main showcase to inspect the Computational Core, projects, and
          technical background.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-ink)] no-underline transition-all hover:brightness-110"
          >
            <ArrowLeft size={16} />
            <span>Return to Portfolio</span>
          </a>
          <a
            href="/#work"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--accent)]"
          >
            <span>Selected Work</span>
          </a>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4 text-xs text-[var(--text-muted)]">
        <span className="tech-label">Sathvik B H — Bengaluru, India</span>
        <span className="font-mono-tech">Static Delivery · Cloudflare Pages</span>
      </div>
    </main>
  );
}
