import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { scrollToTarget } from '../../utils/scrollEngine';

interface BaseProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

type AnchorVariantProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonVariantProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type MagneticButtonProps = AnchorVariantProps | ButtonVariantProps;

export function MagneticButton(props: MagneticButtonProps) {
  const { children, variant = 'primary', className = '', ...rest } = props;
  const elRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = elRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 7;
    el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const el = elRef.current;
    if (!el) return;
    el.style.transform = '';
  };

  const variantClasses =
    variant === 'primary'
      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border border-[var(--accent)] hover:brightness-110'
      : 'bg-transparent text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--text-primary)]';

  const sharedClasses = `inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium tracking-tight transition-[transform,filter,border-color,background-color] duration-200 active:scale-[0.98] select-none cursor-pointer ${variantClasses} ${className}`;

  if ('href' in props && props.href !== undefined) {
    const { href, onClick, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    const isHash = href.startsWith('#');
    return (
      <a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={(e) => {
          if (isHash) {
            e.preventDefault();
            scrollToTarget(href);
          }
          onClick?.(e);
        }}
        className={sharedClasses}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type="button"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={sharedClasses}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
