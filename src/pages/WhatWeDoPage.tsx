import {
  Scale,
  AlertTriangle,
  FileCheck2,
  Activity,
  ClipboardCheck,
  ShieldCheck,
  CheckCircle2,
  Layers,
  Network,
  FileText,
  Search,
  ClipboardList,
  Building2,
  Lock,
  ListChecks,
  ServerCog,
  CreditCard,
  Eye,
  Workflow,
  Zap,
  RefreshCw,
  LifeBuoy,
} from 'lucide-react';
import { type LucideIcon } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { CTASection } from '@/components/CTASection';

type ServiceItem = { title: string; desc: string; icon: LucideIcon };
type ServiceGroup = {
  id: string;
  icon: LucideIcon;
  heading: string;
  items: ServiceItem[];
};

const groups: ServiceGroup[] = [
  {
    id: 'governance',
    icon: Scale,
    heading: 'Governance',
    items: [
      { title: 'IT & Corporate Governance', desc: 'Support organisations in establishing governance structures, roles, responsibilities and decision-making frameworks.', icon: Building2 },
      { title: 'Policy & Framework Development', desc: 'Develop practical policies, procedures, standards and governance frameworks aligned with organisational requirements.', icon: FileText },
      { title: 'Governance Assessments', desc: 'Assess governance structures and identify opportunities for improvement.', icon: Search },
    ],
  },
  {
    id: 'risk-management',
    icon: AlertTriangle,
    heading: 'Risk Management',
    items: [
      { title: 'Enterprise Risk Management', desc: 'Identify, assess, treat and monitor organisational risks.', icon: Layers },
      { title: 'Information Security Risk Management', desc: 'Assess information security risks and develop appropriate treatment strategies.', icon: Lock },
      { title: 'Third-Party Risk Management', desc: 'Help organisations evaluate and manage risks associated with vendors, suppliers and service providers.', icon: Network },
      { title: 'Risk Registers & Treatment Plans', desc: 'Develop structured risk registers and practical risk treatment programmes.', icon: ListChecks },
    ],
  },
  {
    id: 'compliance',
    icon: FileCheck2,
    heading: 'Compliance & Regulatory Advisory',
    items: [
      { title: 'Compliance Gap Assessments', desc: 'Assess current practices against applicable regulatory, contractual and industry requirements.', icon: ClipboardList },
      { title: 'Regulatory Compliance', desc: 'Help organisations understand and address relevant regulatory obligations.', icon: FileCheck2 },
      { title: 'PCI DSS', desc: 'Support organisations with PCI DSS readiness, gap assessments, implementation and compliance programmes.', icon: CreditCard },
      { title: 'Data Privacy', desc: 'Support organisations in establishing appropriate privacy governance, policies and controls.', icon: Eye },
    ],
  },
];

const managementSystems = [
  { code: 'ISO/IEC 27001', name: 'Information Security Management Systems', icon: ShieldCheck },
  { code: 'ISO 22301', name: 'Business Continuity Management Systems', icon: Activity },
  { code: 'ISO/IEC 20000-1', name: 'IT Service Management Systems', icon: ServerCog },
];

const bcServices = [
  { title: 'Business Impact Analysis', icon: Workflow },
  { title: 'Business Continuity Planning', icon: FileText },
  { title: 'Disaster Recovery Planning', icon: LifeBuoy },
  { title: 'Business Continuity Testing', icon: Zap },
  { title: 'Crisis Management Planning', icon: RefreshCw },
  { title: 'Resilience Assessments', icon: Activity },
];

const auditServices = [
  { title: 'Internal Control Assessments', icon: ClipboardCheck },
  { title: 'Internal Audits', icon: ClipboardList },
  { title: 'Compliance Audits', icon: FileCheck2 },
  { title: 'Audit Readiness', icon: CheckCircle2 },
  { title: 'Control Assessments', icon: Search },
  { title: 'Remediation Tracking', icon: RefreshCw },
  { title: 'VAPT Coordination', icon: Lock },
];

export function WhatWeDoPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="What We Do"
        subtitle="Helping organisations turn governance, risk and compliance requirements into practical business outcomes."
      />

      {/* Service catalogue */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page space-y-20 lg:space-y-28">
          {groups.map((group, gi) => (
            <div key={group.id} id={group.id} className="scroll-mt-28">
              <Reveal>
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-teal-400">
                    <group.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                      Service Area 0{gi + 1}
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                      {group.heading}
                    </h2>
                  </div>
                </div>
              </Reveal>

              <div className={`mt-10 grid gap-5 ${group.items.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
                {group.items.map((item, i) => (
                  <Reveal key={item.title} delay={i * 70}>
                    <div className="group h-full rounded-2xl border border-cloud-300 bg-cloud-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-cardHover">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-navy group-hover:text-teal-400">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 font-display text-base font-bold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {item.desc}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}

          {/* Management Systems */}
          <div id="management-systems" className="scroll-mt-28">
            <Reveal>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-teal-400">
                  <Layers className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                    Service Area 04
                  </span>
                  <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                    Management Systems
                  </h2>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="mt-8">
              <p className="max-w-3xl text-base leading-relaxed text-ink-muted">
                SafeNet Consults supports organisations through assessment,
                implementation, documentation, readiness and continual
                improvement activities aligned with recognised international
                standards. We do not issue certifications — we help you become
                ready for certification by an accredited body.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {managementSystems.map((ms, i) => (
                <Reveal key={ms.code} delay={i * 80}>
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-cloud-300 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover">
                    <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-teal-500/8 blur-2xl transition-opacity duration-300 group-hover:bg-teal-500/15" />
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <ms.icon className="h-5 w-5" />
                    </div>
                    <h3 className="relative mt-5 font-display text-xl font-extrabold text-navy">
                      {ms.code}
                    </h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-ink-muted">
                      {ms.name}
                    </p>
                    <div className="relative mt-5 flex flex-wrap gap-1.5">
                      {['Assessment', 'Implementation', 'Readiness', 'Continual Improvement'].map((t) => (
                        <span key={t} className="rounded-full bg-cloud-100 px-2.5 py-1 text-[0.7rem] font-medium text-ink-muted">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Business Continuity & Resilience */}
          <div id="business-continuity" className="scroll-mt-28">
            <Reveal>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-teal-400">
                  <Activity className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                    Service Area 05
                  </span>
                  <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                    Business Continuity &amp; Resilience
                  </h2>
                </div>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {bcServices.map((s, i) => (
                <Reveal key={s.title} delay={i * 60}>
                  <div className="group flex h-full items-center gap-4 rounded-2xl border border-cloud-300 bg-cloud-50 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-white hover:shadow-card">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-navy group-hover:text-teal-400">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-sm font-bold leading-snug text-navy">
                      {s.title}
                    </h3>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Audit & Assurance */}
          <div id="audit-assurance" className="scroll-mt-28">
            <Reveal>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-teal-400">
                  <ClipboardCheck className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                    Service Area 06
                  </span>
                  <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                    Audit &amp; Assurance
                  </h2>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100} className="mt-8">
              <p className="max-w-3xl text-base leading-relaxed text-ink-muted">
                We help organisations assess controls, prepare for audits and
                track remediation. We coordinate vulnerability assessment and
                penetration testing (VAPT) on your behalf with specialist
                providers — we do not present ourselves as a certification
                body, regulator or accredited auditor.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {auditServices.map((s, i) => (
                <Reveal key={s.title} delay={i * 55}>
                  <div className="group flex h-full items-center gap-4 rounded-2xl border border-cloud-300 bg-cloud-50 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-white hover:shadow-card">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-navy group-hover:text-teal-400">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-sm font-bold leading-snug text-navy">
                      {s.title}
                    </h3>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
