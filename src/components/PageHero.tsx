import { type ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-teal-500/12 blur-3xl" />

      <div className="container-page relative py-16 sm:py-20 lg:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          {eyebrow && (
            <span className="eyebrow text-teal-400">
              <span className="h-px w-6 bg-teal-400" />
              {eyebrow}
            </span>
          )}
          <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[3.25rem]">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-cloud-200/80 sm:text-lg">
              {subtitle}
            </p>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
