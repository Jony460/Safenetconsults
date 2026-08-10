import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { navigate } from '@/lib/router';

type Variant = 'primary' | 'secondary' | 'ghost' | 'light' | 'outlineLight';
type Size = 'md' | 'lg';

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> & {
    to?: undefined;
    href?: undefined;
  };

type ButtonAsLink = BaseProps & {
  to: string;
  href?: undefined;
  onClick?: () => void;
  type?: never;
};

type ButtonAsAnchor = BaseProps & {
  href: string;
  to?: undefined;
  onClick?: never;
  type?: never;
};

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const base =
  'group inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none';

const sizes: Record<Size, string> = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-[0.95rem]',
};

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-500 text-white shadow-[0_8px_24px_-8px_rgba(31,94,255,0.5)] hover:bg-brand-600 hover:shadow-[0_12px_32px_-8px_rgba(31,94,255,0.6)] hover:-translate-y-0.5',
  secondary:
    'bg-navy text-white hover:bg-navy-700 hover:-translate-y-0.5 shadow-[0_8px_24px_-10px_rgba(11,31,51,0.5)]',
  ghost:
    'text-navy hover:text-brand-600 hover:bg-brand-50/70',
  light:
    'bg-white text-navy hover:bg-cloud-100 hover:-translate-y-0.5 shadow-[0_8px_24px_-10px_rgba(0,0,0,0.25)]',
  outlineLight:
    'border border-white/25 text-white hover:bg-white/10 hover:border-white/40 backdrop-blur-sm',
};

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', size = 'md', className = '' } = props;
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if ('to' in props && props.to) {
    const { to, onClick } = props as ButtonAsLink;
    return (
      <button
        type="button"
        className={cls}
        onClick={() => {
          navigate(to);
          onClick?.();
        }}
      >
        {children}
      </button>
    );
  }

  if ('href' in props && props.href) {
    const { href, ...rest } = props as ButtonAsAnchor;
    void rest;
    return (
      <a className={cls} href={href}>
        {children}
      </a>
    );
  }

  const { type = 'button', ...rest } = props as ButtonAsButton;
  return (
    <button type={type} className={cls} {...rest}>
      {children}
    </button>
  );
}
