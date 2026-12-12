import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface HardCtaProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  tone?: 'cobalt' | 'gold' | 'dark' | 'light' | 'glass';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function HardCta({
  children,
  href,
  onClick,
  external = false,
  tone = 'cobalt',
  className = '',
  size = 'md',
}: HardCtaProps) {
  const toneClasses: Record<NonNullable<HardCtaProps['tone']>, string> = {
    cobalt:
      'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-[0_14px_30px_-8px_rgba(37,99,235,0.5)]',
    gold:
      'bg-[#E5C17B] hover:bg-[#F0D396] text-[#0D1520] shadow-[0_14px_30px_-8px_rgba(229,193,123,0.45)]',
    dark:
      'bg-[#0D1520] hover:bg-[#2563EB] text-white shadow-[0_12px_28px_-8px_rgba(13,21,32,0.45)]',
    light:
      'bg-white hover:bg-[#E5C17B] text-[#0D1520] shadow-[0_12px_28px_-8px_rgba(13,21,32,0.28)]',
    glass:
      'bg-white/15 backdrop-blur-md border border-white/35 text-white hover:bg-white hover:text-[#0D1520]',
  };

  const sizeClasses: Record<NonNullable<HardCtaProps['size']>, string> = {
    sm: 'px-5 py-3 text-xs',
    md: 'px-6 py-3.5 text-xs sm:text-sm',
    lg: 'px-7 py-4 sm:px-8 sm:py-4 text-sm sm:text-[15px]',
  };

  const sharedClass = `cta-hard-box ${toneClasses[tone]} ${sizeClasses[size]} whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${className}`;

  if (href) {
    return (
      <a
        href={href}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick();
          }
        }}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={sharedClass}
      >
        <span>{children}</span>
        <ArrowRight className="w-4 h-4 cta-arrow shrink-0" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClass}>
      <span>{children}</span>
      <ArrowRight className="w-4 h-4 cta-arrow shrink-0" aria-hidden="true" />
    </button>
  );
}
