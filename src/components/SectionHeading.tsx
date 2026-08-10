import { type ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  dark?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
  dark = false,
}: SectionHeadingProps) {
  const alignCls = align === 'center' ? 'mx-auto text-center' : 'text-left';
  return (
    <Reveal className={`max-w-2xl ${alignCls} ${className}`}>
      {eyebrow && (
        <span className={`eyebrow ${dark ? 'text-teal-400' : ''}`}>
          <span className={`h-px w-6 ${dark ? 'bg-teal-400' : 'bg-brand-500'}`} />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-4 font-display text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[2.5rem] ${
          dark ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? 'text-cloud-200/80' : 'text-ink-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
