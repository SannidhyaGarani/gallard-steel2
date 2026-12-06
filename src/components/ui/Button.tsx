import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  type = 'button',
  className = '',
  disabled = false,
  ariaLabel,
}: ButtonProps) {
  const baseStyles =
    'group relative inline-flex items-center justify-center gap-3 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-precision disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-offwhite text-graphite hover:bg-silver border border-offwhite/90 shadow-[0_0_24px_rgba(74,157,206,0.12)] hover:shadow-[0_0_28px_rgba(74,157,206,0.28)]',
    secondary:
      'bg-titanium/80 text-offwhite border border-silver/25 hover:border-precision/70 hover:bg-titanium',
    ghost:
      'bg-transparent text-silver border border-silver/20 hover:border-precision/60 hover:text-offwhite',
  };

  const combined = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combined} aria-label={ariaLabel}>
        <span>{children}</span>
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 bg-precision transition-transform duration-300 group-hover:translate-x-0.5"
        />
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={combined}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 bg-precision transition-transform duration-300 group-hover:translate-x-0.5"
      />
    </button>
  );
}
