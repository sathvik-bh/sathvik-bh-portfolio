import { useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { SOCIAL_LINKS } from '../../data/social';
import { scrollToTarget } from '../../utils/scrollEngine';
import { Monogram } from '../ui/Monogram';

export function FooterSection() {
  const wordmarkRef = useRef<HTMLSpanElement>(null);

  // Scrolltide fitText pattern: measure at a probe size so wordmark fills container cleanly without vw overflow
  useEffect(() => {
    const el = wordmarkRef.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const PROBE = 100;
    const fit = () => {
      el.style.fontSize = `${PROBE}px`;
      const cs = getComputedStyle(parent);
      const available =
        parent.clientWidth -
        parseFloat(cs.paddingLeft) -
        parseFloat(cs.paddingRight);
      const natural = el.offsetWidth;
      if (natural > 0 && available > 0) {
        el.style.fontSize = `${(PROBE * available) / natural}px`;
      }
    };

    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  return (
    <footer
      id="footer"
      className="mx-auto max-w-[1440px] border-t border-[var(--border)] px-5 pt-14 pb-8 sm:px-8 lg:px-12"
    >
      <div className="flex flex-col justify-between gap-8 pb-12 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <Monogram size={42} className="text-[var(--text-primary)]" />
          <div>
            <p className="text-base font-semibold text-[var(--text-primary)]">
              {PROFILE.fullName}
            </p>
            <p className="tech-label text-[11px] text-[var(--text-secondary)]">
              {PROFILE.degree} · {PROFILE.specialization}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              {s.label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>

      {/* Edge-to-Edge Measured Wordmark */}
      <div className="w-full overflow-hidden border-t border-[var(--border)] pt-6 pb-4">
        <span
          ref={wordmarkRef}
          className="inline-block font-bold tracking-[-0.045em] whitespace-nowrap text-[var(--text-primary)] select-none"
          style={{ lineHeight: 0.85 }}
        >
          SATHVIK B H<span className="text-[var(--accent)]">.</span>
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-muted)]">
        <span className="tech-label">
          07 — Footer · Bengaluru &amp; Shivamogga, Karnataka
        </span>
        <span className="font-mono-tech text-[11px]">
          Digital Craftsmanship · Static Delivery on Cloudflare Pages
        </span>
      </div>
    </footer>
  );
}
