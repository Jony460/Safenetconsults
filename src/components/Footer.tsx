import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import { Wordmark } from '@/components/Logo';
import { Button } from '@/components/Button';
import { navItems, site } from '@/lib/site';
import { navigate } from '@/lib/router';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-cloud-200">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="container-page relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Wordmark light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cloud-200/80">
              {site.description}
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2.5 text-cloud-200/85 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-teal-400" />
                {site.email}
              </a>
              <p className="flex items-center gap-2.5 text-cloud-200/85">
                <Phone className="h-4 w-4 text-teal-400" />
                {site.phone}
              </p>
              <p className="flex items-center gap-2.5 text-cloud-200/85">
                <MapPin className="h-4 w-4 text-teal-400" />
                {site.location}
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-cloud-200/60">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => navigate(item.href)}
                    className="text-cloud-200/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-cloud-200/60">
              {site.tagline}
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-cloud-200/80">
              Whether you are preparing for an audit, implementing a management
              system or strengthening your risk and compliance programme, we
              can help.
            </p>
            <div className="mt-6">
              <Button to="/contact" variant="light" size="md">
                Request a Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-cloud-200/60 sm:flex-row">
          <p>
            © {site.year} {site.name}. All rights reserved.
          </p>
          <p className="text-cloud-200/50">
            Governance. Risk. Compliance. Resilience.
          </p>
        </div>
      </div>
    </footer>
  );
}
