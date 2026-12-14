import { useEffect, useRef, useState } from 'react';
import { Gauge, Github, Menu, Moon, Sun, X } from 'lucide-react';
import { Monogram } from '../ui/Monogram';
import { scrollToTarget } from '../../utils/scrollEngine';
import type { ThemeMode } from '../../hooks/useTheme';

interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly num: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home', num: '01' },
  { id: 'about', label: 'About', num: '02' },
  { id: 'work', label: 'Work', num: '03' },
  { id: 'skills', label: 'Skills', num: '04' },
  { id: 'journey', label: 'Journey', num: '05' },
  { id: 'contact', label: 'Contact', num: '06' },
];

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  lowPowerMode: boolean;
  onToggleLowPower: () => void;
  activeSection: string;
}

export function Navbar({
  theme,
  onToggleTheme,
  lowPowerMode,
  onToggleLowPower,
  activeSection,
}: NavbarProps) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastYRef = useRef(0);
  const pointerInHeaderRef = useRef(false);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);
  const mobileOpenBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (mobileOpen || pointerInHeaderRef.current) {
        setHidden(false);
        lastYRef.current = y;
        return;
      }
      if (y < 96) {
        setHidden(false);
      } else if (y > lastYRef.current + 12) {
        setHidden(true);
      } else if (y < lastYRef.current - 12) {
        setHidden(false);
      }
      lastYRef.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.clientY <= 68) {
        setHidden(false);
      }
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    mobileCloseBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        mobileOpenBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollToTarget(`#${id}`);
  };

  return (
    <>
      <header
        onMouseEnter={() => {
          pointerInHeaderRef.current = true;
          setHidden(false);
        }}
        onMouseLeave={() => {
          pointerInHeaderRef.current = false;
        }}
        onFocusCapture={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-[var(--ease-out-expo)] ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3.5 transition-colors duration-300 sm:px-8 lg:px-12 ${
            scrolled
              ? 'border-b border-[var(--border)] bg-[var(--bg-primary)]/90 backdrop-blur-md'
              : 'bg-transparent'
          }`}
        >
          {/* Left: SBH Monogram */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center gap-3 text-[var(--text-primary)] no-underline"
            aria-label="Sathvik B H — Back to Home"
          >
            <Monogram
              size={34}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <span className="hidden font-mono-tech text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase sm:inline">
              Sathvik B H
            </span>
          </a>

          {/* Center / Right Desktop Links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    data-active={isActive}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`editorial-link py-1 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="font-mono-tech text-[10px] text-[var(--accent)]">
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Far Right: Low-Power Toggle + Theme Toggle + GitHub + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleLowPower}
              aria-pressed={lowPowerMode}
              aria-label={
                lowPowerMode
                  ? 'ECO low-power mode active, switch to 3D mode'
                  : '3D mode active, switch to low-power ECO mode'
              }
              title={lowPowerMode ? 'Low-power mode: ON' : 'Low-power mode: OFF'}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-2.5 text-xs transition-colors ${
                lowPowerMode
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Gauge size={15} />
              <span aria-hidden="true" className="tech-label hidden text-[10px] xl:inline">
                {lowPowerMode ? 'ECO' : '3D'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a
              href="https://github.com/sathvik-bh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (@sathvik-bh)"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Github size={16} />
            </a>

            <button
              ref={mobileOpenBtnRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] lg:hidden"
            >
              <Menu size={17} />
            </button>
          </div>
        </nav>
      </header>

      {/* Fullscreen Mobile Navigation */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-[60] flex flex-col justify-between bg-[var(--bg-primary)] px-6 py-6 transition-[opacity,visibility] duration-300 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto visible opacity-100'
            : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
          <div className="flex items-center gap-3">
            <Monogram size={34} />
            <span className="tech-label text-[var(--text-secondary)]">Navigation</span>
          </div>
          <button
            ref={mobileCloseBtnRef}
            type="button"
            onClick={() => {
              setMobileOpen(false);
              mobileOpenBtnRef.current?.focus();
            }}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-primary)]"
          >
            <X size={18} />
          </button>
        </div>

        <ul className="my-auto flex flex-col gap-4 py-8">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <li
                key={item.id}
                style={{
                  transitionDelay: mobileOpen ? `${idx * 45}ms` : '0ms',
                }}
                className={`transition-all duration-300 ease-[var(--ease-out-expo)] ${
                  mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  tabIndex={mobileOpen ? 0 : -1}
                  className="flex items-baseline gap-4 border-b border-[var(--border-subtle)] pb-3 no-underline"
                >
                  <span className="font-mono-tech text-xs text-[var(--accent)]">
                    {item.num}
                  </span>
                  <span
                    className={`text-3xl font-semibold tracking-tight ${
                      isActive
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs text-[var(--text-secondary)]">
          <span className="tech-label">Bengaluru · AI & ML</span>
          <a
            href="https://github.com/sathvik-bh"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={mobileOpen ? 0 : -1}
            className="tech-label text-[var(--text-primary)] no-underline hover:text-[var(--accent)]"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </>
  );
}
