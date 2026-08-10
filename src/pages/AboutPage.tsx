import {
  Scale,
  Compass,
  ShieldCheck,
  Sparkles,
  Users,
  TrendingUp,
  ArrowRight,
  Target,
  Eye,
  CheckCircle2,
} from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { CTASection } from '@/components/CTASection';
import { Button } from '@/components/Button';

const values = [
  { icon: Scale, title: 'Integrity', desc: 'We promote transparency, accountability and ethical decision-making.' },
  { icon: Sparkles, title: 'Excellence', desc: 'We pursue high standards in every engagement.' },
  { icon: Compass, title: 'Practicality', desc: 'We focus on solutions that work in the real world.' },
  { icon: Users, title: 'Trust', desc: 'We build relationships based on confidentiality, professionalism and reliability.' },
  { icon: TrendingUp, title: 'Continuous Improvement', desc: 'We encourage organisations to continually evaluate and improve their governance and control environments.' },
];

const approachFlow = [
  { label: 'Govern', icon: Scale },
  { label: 'Identify', icon: Eye },
  { label: 'Manage', icon: ShieldCheck },
  { label: 'Improve', icon: TrendingUp },
  { label: 'Assure', icon: CheckCircle2 },
];

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SafeNet Consults"
        title="Building Organisations That Can Be Trusted."
        subtitle="SafeNet Consults is a Governance, Risk and Compliance consulting firm focused on helping organisations strengthen their governance structures, manage risk, meet compliance obligations and build operational resilience."
      />

      {/* Intro with abstract visual */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Who We Are"
              title="A focused GRC advisory partner"
              subtitle="We work alongside organisations to understand their environment, identify the risks that matter, and put practical governance, risk and compliance frameworks in place — frameworks that support business objectives rather than slowing them down."
            />
            <Reveal delay={120} className="mt-8 space-y-4">
              {[
                'Advisory-led, not tooling-led — we focus on outcomes, not dashboards.',
                'Aligned with recognised standards including ISO/IEC 27001, ISO 22301 and PCI DSS.',
                'Experienced across governance, risk, compliance, resilience and assurance.',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" />
                  <p className="text-base leading-relaxed text-ink">{point}</p>
                </div>
              ))}
            </Reveal>
            <Reveal delay={200} className="mt-9">
              <Button to="/what-we-do" variant="secondary" size="lg">
                Explore Our Services
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={160}>
              <div className="relative overflow-hidden rounded-3xl border border-cloud-300 bg-navy p-10 shadow-card">
                <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/20 blur-3xl" />
                <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-teal-500/15 blur-3xl" />
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-teal-400 ring-1 ring-white/15">
                    <ShieldCheck className="h-7 w-7" />
                  </div>
                  <p className="mt-7 font-display text-2xl font-extrabold leading-snug text-white">
                    Governance. Risk. Compliance. Resilience.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-cloud-200/80">
                    Four disciplines, one objective: organisations that can be
                    trusted to grow with confidence.
                  </p>
                  <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                    {[
                      { k: 'GRC', v: 'Advisory' },
                      { k: 'ISO', v: 'Ready' },
                    ].map((s) => (
                      <div key={s.k}>
                        <p className="font-display text-xl font-extrabold text-white">{s.k}</p>
                        <p className="mt-1 text-xs text-cloud-200/70">{s.v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-cloud-100 py-20 lg:py-28">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="group h-full overflow-hidden rounded-2xl border border-cloud-300 bg-white p-9 shadow-card transition-all duration-300 hover:shadow-cardHover">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-teal-400">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                Our Mission
              </h3>
              <p className="mt-3 font-display text-xl font-bold leading-snug text-navy sm:text-2xl">
                To help organisations build trusted, resilient and accountable
                businesses through practical governance, risk and compliance
                solutions.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="group h-full overflow-hidden rounded-2xl border border-cloud-300 bg-white p-9 shadow-card transition-all duration-300 hover:shadow-cardHover">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-teal-400">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                Our Vision
              </h3>
              <p className="mt-3 font-display text-xl font-bold leading-snug text-navy sm:text-2xl">
                To become a trusted GRC advisory partner for organisations
                seeking sustainable growth, resilience and regulatory
                confidence.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our Values"
            title="What guides our work"
            subtitle="The principles that shape every engagement and every recommendation we make."
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <div className="group h-full rounded-2xl border border-cloud-300 bg-cloud-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-cardHover">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-navy group-hover:text-teal-400">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy">
                    {v.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {v.desc}
                  </p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={values.length * 70}>
              <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-dashed border-brand-200 bg-brand-50/40 p-7">
                <p className="font-display text-base font-bold text-navy">
                  Want to know how these values translate into practice?
                </p>
                <button
                  type="button"
                  onClick={() => (window.location.hash = '/what-we-do')}
                  className="link-underline mt-4 text-sm text-brand-600"
                >
                  See our services
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="relative overflow-hidden bg-navy py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
        <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-brand-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-teal-500/12 blur-3xl" />

        <div className="container-page relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow text-teal-400">
              <span className="h-px w-6 bg-teal-400" />
              Our Approach
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-[2.5rem]">
              From Compliance Requirement to Business Advantage
            </h2>
            <p className="mt-5 text-base leading-relaxed text-cloud-200/80 sm:text-lg">
              Compliance should not simply be about passing an audit. Effective
              governance and risk management should help organisations make
              better decisions, protect critical assets, improve resilience
              and build trust with customers, partners and regulators.
            </p>
          </Reveal>

          <Reveal delay={140} className="mt-16">
            <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:justify-between">
              {approachFlow.map((step, i) => (
                <div key={step.label} className="flex flex-1 items-center gap-3 lg:flex-col lg:gap-0">
                  <div className="group flex w-full flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-teal-400/40 hover:bg-white/10 lg:max-w-[180px]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-teal-400 ring-1 ring-white/15 transition-colors duration-300 group-hover:bg-teal-500 group-hover:text-white">
                      <step.icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 font-display text-base font-bold text-white">
                      {step.label}
                    </p>
                  </div>
                  {i < approachFlow.length - 1 && (
                    <div className="flex items-center justify-center px-2 text-cloud-200/40 lg:px-0 lg:pt-2">
                      <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
