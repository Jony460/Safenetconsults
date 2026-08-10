import {
  ArrowRight,
  Scale,
  ShieldCheck,
  FileCheck2,
  Lock,
  Activity,
  ClipboardCheck,
  Target,
  AlertTriangle,
  BookOpenCheck,
  Briefcase,
  Search,
  Lightbulb,
  Wrench,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { CTASection } from '@/components/CTASection';
import { HeroVisual } from '@/components/HeroVisual';
import { navigate } from '@/lib/router';

const services = [
  {
    icon: Scale,
    title: 'Governance',
    desc: 'Help organisations establish effective governance structures, policies, accountability frameworks and decision-making processes.',
  },
  {
    icon: AlertTriangle,
    title: 'Risk Management',
    desc: 'Identify, assess and manage business, technology and information security risks through structured risk-management practices.',
    tag: 'Risk',
  },
  {
    icon: FileCheck2,
    title: 'Regulatory & Compliance',
    desc: 'Help organisations understand regulatory requirements and establish controls to support ongoing compliance.',
    tag: 'Compliance',
  },
  {
    icon: Lock,
    title: 'Information Security',
    desc: 'Support organisations in establishing and improving information security governance, policies, controls and management systems.',
    tag: 'InfoSec',
  },
  {
    icon: Activity,
    title: 'Business Continuity & Resilience',
    desc: 'Help organisations prepare for disruption through business continuity planning, disaster recovery and resilience programmes.',
    tag: 'Resilience',
  },
  {
    icon: ClipboardCheck,
    title: 'Audit & Assurance',
    desc: 'Assess organisational controls, identify gaps and help organisations prepare for internal, regulatory and external audits.',
    tag: 'Assurance',
  },
];

const why = [
  {
    icon: Wrench,
    title: 'Practical Approach',
    desc: 'We focus on solutions that can be implemented and sustained within real business environments.',
  },
  {
    icon: Target,
    title: 'Risk-Based Thinking',
    desc: 'Our approach prioritises the risks that matter most to your organisation and its objectives.',
  },
  {
    icon: BookOpenCheck,
    title: 'Regulatory Awareness',
    desc: 'We help organisations navigate evolving regulatory, industry and compliance requirements.',
  },
  {
    icon: Briefcase,
    title: 'Business-Focused Advisory',
    desc: 'We connect governance and compliance requirements with business priorities rather than treating them as isolated activities.',
  },
];

const steps = [
  { num: '01', title: 'Assess', desc: 'Understand your current environment, risks, controls and compliance position.', icon: Search },
  { num: '02', title: 'Advise', desc: 'Develop practical recommendations aligned with your business objectives.', icon: Lightbulb },
  { num: '03', title: 'Implement', desc: 'Support the organisation in putting appropriate frameworks, policies and controls into practice.', icon: Wrench },
  { num: '04', title: 'Assure', desc: 'Measure progress, validate controls and help maintain ongoing compliance.', icon: CheckCircle2 },
];

export function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cloud-100 via-white to-white">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
        <div className="pointer-events-none absolute -right-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-brand-500/8 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-teal-500/8 blur-3xl" />

        <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="eyebrow">
                <span className="h-px w-6 bg-brand-500" />
                Governance. Risk. Compliance. Resilience.
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.5rem]">
                Building Trust Through{' '}
                <span className="relative whitespace-nowrap">
                  <span className="relative z-10 bg-gradient-to-r from-brand-600 to-teal-500 bg-clip-text text-transparent">
                    Governance,
                  </span>
                </span>{' '}
                Risk &amp; Compliance.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
                SafeNet Consults helps organisations strengthen governance,
                manage risk, meet regulatory requirements and build resilient
                business operations.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button to="/contact" size="lg">
                  Request a Consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
                <Button to="/what-we-do" variant="ghost" size="lg">
                  Explore Our Services
                </Button>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-cloud-300 pt-7">
                {[
                  { k: 'GRC', v: 'Advisory' },
                  { k: 'ISO', v: 'Ready' },
                  { k: 'Risk', v: 'Focused' },
                ].map((s) => (
                  <div key={s.k}>
                    <dt className="font-display text-2xl font-extrabold text-navy">{s.k}</dt>
                    <dd className="mt-1 text-sm text-ink-muted">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={200} className="relative mx-auto max-w-lg lg:mr-0">
              <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-500/10 to-teal-500/10 blur-2xl" />
              <HeroVisual className="h-auto w-full animate-float" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Introduction"
              title="Confidence in Every Decision."
              subtitle="Effective governance and risk management are essential to building organisations that can grow with confidence. SafeNet Consults works with organisations to identify risks, strengthen controls, improve compliance and establish practical frameworks that support business objectives."
            />
            <Reveal delay={120} className="mt-8">
              <Button to="/about" variant="secondary" size="lg">
                Discover SafeNet Consults
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={160} className="relative">
              <div className="relative overflow-hidden rounded-2xl border border-cloud-300 bg-cloud-100 p-8 shadow-card">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-teal-500/10 blur-2xl" />
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-teal-400">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <p className="font-display text-lg font-bold text-navy">
                    A structured approach to GRC
                  </p>
                </div>
                <ul className="mt-6 space-y-3.5">
                  {[
                    'Governance structures aligned to strategy',
                    'Risk-based, control-aware advisory',
                    'Compliance with regulatory & industry requirements',
                    'Resilient, audit-ready operations',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="bg-cloud-100 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="What We Do"
            title="What We Do"
            subtitle="Practical GRC solutions designed around your organisation."
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <button
                  type="button"
                  onClick={() => navigate('/what-we-do')}
                  className="group h-full w-full text-left"
                >
                  <div className="group/card relative h-full overflow-hidden rounded-2xl border border-cloud-300 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-cardHover">
                    <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-50 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-teal-400 transition-colors duration-300 group-hover/card:bg-brand-500 group-hover/card:text-white">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <h3 className="relative mt-5 font-display text-lg font-bold text-navy">
                      {s.title}
                    </h3>
                    <p className="relative mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {s.desc}
                    </p>
                    <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 opacity-0 transition-all duration-300 group-hover/card:opacity-100">
                      Learn more
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/card:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120} className="mt-12 text-center">
            <Button to="/what-we-do" variant="secondary" size="lg">
              View All Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* WHY SAFENET */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why SafeNet Consults?"
            title="Why SafeNet Consults?"
            subtitle="A consulting partner focused on outcomes that hold up in the real world."
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w, i) => (
              <Reveal key={w.title} delay={i * 70}>
                <div className="group h-full rounded-2xl border border-cloud-300 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-teal-500 group-hover:text-white">
                    <w.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-navy">
                    {w.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {w.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="relative overflow-hidden bg-cloud-100 py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" />
        <div className="container-page relative">
          <SectionHeading
            eyebrow="Our Approach"
            title="Our Approach"
            subtitle="A clear, repeatable path from understanding your environment to assured, ongoing compliance."
            align="center"
            className="mx-auto"
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.num} delay={i * 90}>
                <div className="group relative h-full rounded-2xl border border-cloud-300 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-extrabold text-cloud-300 transition-colors duration-300 group-hover:text-brand-200">
                      {step.num}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-teal-400 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                      <step.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-bold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {step.desc}
                  </p>
                  {i < steps.length - 1 && (
                    <div className="pointer-events-none absolute -right-3 top-1/2 hidden h-px w-6 -translate-y-1/2 bg-cloud-300 lg:block" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
