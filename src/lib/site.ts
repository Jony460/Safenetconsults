export const site = {
  name: 'SafeNet Consults',
  tagline: 'Governance. Risk. Compliance. Resilience.',
  description:
    'Helping organisations strengthen governance, manage risk, achieve compliance and build resilient operations.',
  email: 'info@safenetconsults.com',
  phone: '+234 XXX XXX XXXX',
  location: 'Lagos, Nigeria',
  year: 2026,
};

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'What We Do', href: '/what-we-do' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const serviceOptions = [
  'Governance Advisory',
  'Risk Management',
  'Compliance Advisory',
  'ISO 27001',
  'ISO 22301',
  'ISO 20000-1',
  'PCI DSS',
  'Data Privacy',
  'Business Continuity',
  'Audit & Assurance',
  'Other',
];
