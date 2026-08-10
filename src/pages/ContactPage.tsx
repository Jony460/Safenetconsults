import { useState, type FormEvent } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Send,
} from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { site, serviceOptions } from '@/lib/site';
import { supabase, type Enquiry } from '@/lib/supabase';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const fieldBase =
  'w-full rounded-xl border border-cloud-300 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100';

export function ContactPage() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload: Enquiry = {
      full_name: String(formData.get('full_name') ?? '').trim(),
      organisation: String(formData.get('organisation') ?? '').trim() || undefined,
      email: String(formData.get('email') ?? '').trim(),
      phone: String(formData.get('phone') ?? '').trim() || undefined,
      service_required: String(formData.get('service_required') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim() || undefined,
    };

    if (!payload.full_name || !payload.email || !payload.service_required) {
      setStatus('error');
      setErrorMsg('Please complete the required fields (name, email and service).');
      return;
    }

    if (!supabase) {
      setStatus('error');
      setErrorMsg('The enquiry service is not configured. Please email us directly.');
      return;
    }

    const { error } = await supabase.from('enquiries').insert(payload);

    if (error) {
      setStatus('error');
      setErrorMsg('We could not submit your enquiry right now. Please try again or email us directly.');
      return;
    }

    setStatus('success');
    form.reset();
  };

  return (
    <>
      <PageHero
        eyebrow="Contact / Enquiries"
        title="Let's Talk About Your GRC Needs."
        subtitle="Have a compliance requirement, audit coming up, risk challenge or management system you need to establish? Tell us about it."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                Submit an Enquiry
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-muted">
                Share a few details about your organisation and what you need.
                Our team will get back to you shortly.
              </p>
            </Reveal>

            <Reveal delay={100} className="mt-8">
              {status === 'success' ? (
                <div className="flex flex-col items-start gap-4 rounded-2xl border border-teal-200 bg-teal-50 p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-500 text-white">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy">
                      Thank you. Your enquiry has been received.
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      Our team will get back to you shortly.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="link-underline text-sm font-semibold text-brand-600"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="full_name" className="mb-1.5 block text-sm font-semibold text-navy">
                        Full Name <span className="text-brand-600">*</span>
                      </label>
                      <input
                        id="full_name"
                        name="full_name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Your full name"
                        className={fieldBase}
                      />
                    </div>
                    <div>
                      <label htmlFor="organisation" className="mb-1.5 block text-sm font-semibold text-navy">
                        Organisation
                      </label>
                      <input
                        id="organisation"
                        name="organisation"
                        type="text"
                        autoComplete="organization"
                        placeholder="Company or organisation"
                        className={fieldBase}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-navy">
                        Business Email <span className="text-brand-600">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@company.com"
                        className={fieldBase}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-navy">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+234 ..."
                        className={fieldBase}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service_required" className="mb-1.5 block text-sm font-semibold text-navy">
                      Service Required <span className="text-brand-600">*</span>
                    </label>
                    <select
                      id="service_required"
                      name="service_required"
                      required
                      defaultValue=""
                      className={fieldBase}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-navy">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell us about your GRC needs, timelines and any context that would help."
                      className={`${fieldBase} resize-y`}
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(31,94,255,0.5)] transition-all duration-300 hover:bg-brand-600 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_rgba(31,94,255,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:opacity-70 disabled:pointer-events-none"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Enquiry
                          <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>
                    <p className="text-xs text-ink-muted">
                      We respect your privacy. Your details are used only to
                      respond to your enquiry.
                    </p>
                  </div>
                </form>
              )}
            </Reveal>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-5">
            <Reveal delay={140}>
              <div className="overflow-hidden rounded-2xl border border-cloud-300 bg-cloud-100 p-8 shadow-card">
                <h3 className="font-display text-lg font-bold text-navy">
                  Contact Information
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  Prefer to reach out directly? Use the details below.
                </p>

                <div className="mt-7 space-y-5">
                  <a
                    href={`mailto:${site.email}`}
                    className="group flex items-start gap-4 rounded-xl border border-transparent p-3 transition-colors hover:border-cloud-300 hover:bg-white"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-teal-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Email
                      </p>
                      <p className="mt-1 text-sm font-semibold text-navy group-hover:text-brand-600">
                        {site.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 rounded-xl border border-transparent p-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-teal-400">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Phone
                      </p>
                      <p className="mt-1 text-sm font-semibold text-navy">
                        {site.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-xl border border-transparent p-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-teal-400">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Location
                      </p>
                      <p className="mt-1 text-sm font-semibold text-navy">
                        {site.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 rounded-xl border border-brand-100 bg-brand-50/60 p-5">
                  <p className="text-sm font-semibold text-navy">
                    What happens next?
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                    <li className="flex items-start gap-2.5">
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      We review your enquiry and match it to the right advisor.
                    </li>
                    <li className="flex items-start gap-2.5">
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      We arrange an initial consultation at a time that suits you.
                    </li>
                    <li className="flex items-start gap-2.5">
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      You receive a practical, tailored next-step recommendation.
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
