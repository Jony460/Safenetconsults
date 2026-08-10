import { type SVGProps } from 'react';

/**
 * Abstract GRC network visual: interconnected nodes representing governance,
 * risk and compliance domains, with concentric assurance rings.
 * Pure SVG — no external assets, scales crisply on all viewports.
 */
export function HeroVisual({ className = '', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 520 520"
      className={className}
      fill="none"
      role="img"
      aria-label="Abstract network representing governance, risk and compliance domains"
      {...props}
    >
      <defs>
        <radialGradient id="hv-glow" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#1F5EFF" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#1F5EFF" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#1F5EFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hv-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#1F5EFF" />
        </linearGradient>
        <linearGradient id="hv-node" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="100%" stopColor="#1F5EFF" />
        </linearGradient>
        <filter id="hv-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* glow */}
      <circle cx="260" cy="240" r="230" fill="url(#hv-glow)" />

      {/* concentric assurance rings */}
      <circle cx="260" cy="240" r="200" stroke="url(#hv-ring)" strokeOpacity="0.18" strokeWidth="1" />
      <circle cx="260" cy="240" r="150" stroke="url(#hv-ring)" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="2 6" />
      <circle cx="260" cy="240" r="100" stroke="url(#hv-ring)" strokeOpacity="0.4" strokeWidth="1" />

      {/* cross axes */}
      <line x1="260" y1="40" x2="260" y2="440" stroke="#1F5EFF" strokeOpacity="0.08" strokeWidth="1" />
      <line x1="60" y1="240" x2="460" y2="240" stroke="#1F5EFF" strokeOpacity="0.08" strokeWidth="1" />

      {/* connection lines */}
      <g stroke="#1F5EFF" strokeOpacity="0.32" strokeWidth="1.2">
        <line x1="260" y1="240" x2="260" y2="120" />
        <line x1="260" y1="240" x2="372" y2="180" />
        <line x1="260" y1="240" x2="372" y2="320" />
        <line x1="260" y1="240" x2="260" y2="360" />
        <line x1="260" y1="240" x2="148" y2="320" />
        <line x1="260" y1="240" x2="148" y2="180" />
        <line x1="260" y1="120" x2="372" y2="180" />
        <line x1="372" y1="180" x2="372" y2="320" />
        <line x1="372" y1="320" x2="260" y2="360" />
        <line x1="260" y1="360" x2="148" y2="320" />
        <line x1="148" y1="320" x2="148" y2="180" />
        <line x1="148" y1="180" x2="260" y2="120" />
      </g>

      {/* outer nodes */}
      <g>
        <circle cx="260" cy="120" r="9" fill="url(#hv-node)" />
        <circle cx="372" cy="180" r="9" fill="url(#hv-node)" />
        <circle cx="372" cy="320" r="9" fill="url(#hv-node)" />
        <circle cx="260" cy="360" r="9" fill="url(#hv-node)" />
        <circle cx="148" cy="320" r="9" fill="url(#hv-node)" />
        <circle cx="148" cy="180" r="9" fill="url(#hv-node)" />
      </g>

      {/* pulse rings on outer nodes */}
      <g fill="none" stroke="#14B8A6" strokeWidth="1.2" opacity="0.5">
        <circle cx="260" cy="120" r="9" className="origin-center" style={{ transformBox: 'fill-box', animation: 'pulse-ring 2.4s cubic-bezier(0.4,0,0.2,1) infinite' }} />
        <circle cx="372" cy="320" r="9" style={{ transformBox: 'fill-box', animation: 'pulse-ring 2.4s cubic-bezier(0.4,0,0.2,1) infinite 0.8s' }} />
        <circle cx="148" cy="180" r="9" style={{ transformBox: 'fill-box', animation: 'pulse-ring 2.4s cubic-bezier(0.4,0,0.2,1) infinite 1.6s' }} />
      </g>

      {/* center hub */}
      <circle cx="260" cy="240" r="34" fill="#0B1F33" />
      <circle cx="260" cy="240" r="34" fill="none" stroke="#14B8A6" strokeWidth="1.5" strokeOpacity="0.6" />
      <circle cx="260" cy="240" r="24" fill="none" stroke="#1F5EFF" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M250 240 L257 247 L271 233" fill="none" stroke="#14B8A6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* floating accents */}
      <g fill="#14B8A6" opacity="0.7">
        <circle cx="430" cy="90" r="3" />
        <circle cx="92" cy="400" r="3" />
        <circle cx="440" cy="400" r="2.5" />
        <circle cx="80" cy="100" r="2.5" />
      </g>
    </svg>
  );
}
