import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
      <div className="pointer-events-none absolute -left-16 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brand-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-teal-500/15 blur-3xl" />

      <div className="container-page relative py-20 lg:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow text-teal-400">
            <span className="h-px w-6 bg-teal-400" />
            Get in touch
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
            Ready to strengthen your organisation's GRC posture?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cloud-200/80 sm:text-lg">
            Whether you are preparing for an audit, implementing a management
            system or looking to improve your risk and compliance programme,
            SafeNet Consults can help.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/contact" variant="primary" size="lg">
              Request a Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button to="/what-we-do" variant="outlineLight" size="lg">
              Explore Our Services
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
