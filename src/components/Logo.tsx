import { type SVGProps } from 'react';

export function Logo({ className = '', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 56 56"
      className={className}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="safenet-logo" x1="10" y1="8" x2="47" y2="49" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1D5D58" />
          <stop offset="0.56" stopColor="#2C756E" />
          <stop offset="1" stopColor="#6B8992" />
        </linearGradient>
      </defs>
      <g stroke="url(#safenet-logo)" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="28" cy="28" r="18.5" strokeWidth="3.4" />
        <path d="M9.7 28h36.6" strokeWidth="2.2" />
        <path d="M28 9.5c5.2 4.8 8 11.1 8 18.5S33.2 41.7 28 46.5" strokeWidth="2.2" />
        <path d="M28 9.5c-5.2 4.8-8 11.1-8 18.5s2.8 13.7 8 18.5" strokeWidth="2.2" />
        <path d="M12.4 18.1c4.5 2 9.7 3 15.6 3s11.1-1 15.6-3" strokeWidth="2.2" />
        <path d="M12.4 37.9c4.5-2 9.7-3 15.6-3s11.1 1 15.6 3" strokeWidth="2.2" />
        <path d="M4.6 38.3c8.1-7.3 16.4-9.3 25-6 8.6 3.3 15.9 1.7 21.8-4.7" stroke="url(#safenet-logo)" strokeWidth="4" />
        <path d="M4.6 38.3c8.1-7.3 16.4-9.3 25-6 8.6 3.3 15.9 1.7 21.8-4.7" stroke="white" strokeOpacity="0.42" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

export function Wordmark({ className = '', light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Logo className="h-9 w-9 shrink-0" />
      <span className="leading-none">
        <span className={`block font-display text-[1.05rem] font-extrabold tracking-[0.06em] ${light ? 'text-white' : 'text-[#1D5D58]'}`}>
          SAFENET
        </span>
        <span className={`mt-1 block text-[0.5rem] font-bold uppercase tracking-[0.22em] ${light ? 'text-cloud-200/80' : 'text-[#6B8992]'}`}>
          Consults Ltd
        </span>
      </span>
    </span>
  );
}
