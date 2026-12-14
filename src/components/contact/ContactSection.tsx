import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import {
  PUBLIC_CONTACT_EMAIL,
  RESUME_PATH,
  SOCIAL_LINKS,
} from '../../data/social';
import { formatISTTime } from '../../utils/formatIST';

export function ContactSection() {
  const [istTime, setIstTime] = useState<string>(() => formatISTTime());
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(formatISTTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const linkedInUrl =
    SOCIAL_LINKS.find((s) => s.id === 'linkedin')?.url ??
    'https://www.linkedin.com/in/sathvik-bh/';
  const copyValue = PUBLIC_CONTACT_EMAIL ?? linkedInUrl;
  const copyLabel = PUBLIC_CONTACT_EMAIL ? 'Copy email' : 'Copy LinkedIn URL';

  const handleCopy = async () => {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(copyValue);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const ta = document.createElement('textarea');
        ta.value = copyValue;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        success = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-[1440px] border-t border-[var(--border)] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
        <span className="tech-label text-[var(--accent)]">06 — Contact</span>
        <span className="tech-label text-[var(--text-muted)]">
          IST {istTime} · BENGALURU, INDIA
        </span>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Editorial Invitation & Direct Clipboard Card */}
        <div className="lg:col-span-6">
          <h2
            id="contact-heading"
            data-reveal
            className="display-section text-[var(--text-primary)]"
          >
            Let&apos;s build something{' '}
            <em className="font-serif-editorial text-[var(--accent)]">
              deliberate
            </em>
            .
          </h2>

          <p
            data-reveal
            style={{ '--i': 1 } as React.CSSProperties}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {PROFILE.availabilityNote}
          </p>

          {/* Copy Contact Card */}
          <div
            data-reveal
            style={{ '--i': 2 } as React.CSSProperties}
            className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)]/70 p-4 sm:p-5"
          >
            <div className="min-w-0">
              <span className="tech-label flex items-center gap-2 text-[10px] text-[var(--copper)]">
                <Mail size={12} />
                <span>
                  {PUBLIC_CONTACT_EMAIL
                    ? 'DIRECT EMAIL'
                    : 'DIRECT CONTACT CHANNEL'}
                </span>
              </span>
              {PUBLIC_CONTACT_EMAIL ? (
                <a
                  href={`mailto:${PUBLIC_CONTACT_EMAIL}`}
                  className="mt-1.5 block truncate font-mono-tech text-sm text-[var(--text-primary)] no-underline hover:text-[var(--accent)]"
                >
                  {PUBLIC_CONTACT_EMAIL}
                </a>
              ) : (
                <p className="mt-1.5 font-mono-tech text-xs text-[var(--text-secondary)]">
                  linkedin.com/in/sathvik-bh · Preferred professional contact
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              aria-live="polite"
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                copied
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
              }`}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied!' : copyLabel}</span>
            </button>
          </div>

          <div
            data-reveal
            style={{ '--i': 3 } as React.CSSProperties}
            className="mt-6 flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]"
          >
            <span className="inline-flex items-center gap-2 rounded-[4px] border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2">
              <MapPin size={15} className="text-[var(--accent)]" />
              <span>{PROFILE.location}</span>
            </span>

            {__HAS_RESUME__ ? (
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={RESUME_PATH}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--accent)] px-5 py-2 text-sm font-medium text-[var(--accent-ink)] no-underline transition-all hover:brightness-110"
                >
                  <FileDown size={15} />
                  <span>Download Resume (PDF)</span>
                </a>
                <a
                  href={RESUME_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>View Resume</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            ) : (
              <span className="tech-label rounded-[4px] border border-[var(--border-subtle)] px-3.5 py-2 text-[11px] text-[var(--text-muted)]">
                Resume PDF — available upon request via email or LinkedIn
              </span>
            )}
          </div>
        </div>

        {/* Right: Verified Professional Profiles */}
        <div className="lg:col-span-6">
          <div className="divide-y divide-[var(--border)] rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)]/55">
            {SOCIAL_LINKS.map((link, idx) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="open"
                data-reveal
                style={{ '--i': idx } as React.CSSProperties}
                className="group flex items-center justify-between gap-4 p-6 no-underline transition-colors hover:bg-[var(--bg-elevated)]/70"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="tech-label text-[10px] text-[var(--accent)]">
                      0{idx + 1}
                    </span>
                    <span className="text-lg font-semibold text-[var(--text-primary)]">
                      {link.label}
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--copper)]">
                      {link.handle}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                    {link.description}
                  </p>
                </div>

                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-primary)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[#F3EFE6]">
                  <ArrowUpRight size={17} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
