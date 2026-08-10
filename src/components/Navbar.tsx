import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { navItems } from '@/lib/site';
import { navigate } from '@/lib/router';
import { Wordmark } from '@/components/Logo';
import { Button } from '@/components/Button';

export function Navbar({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) =>
    href === '/' ? path === '/' : path.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-md border-b border-cloud-300/70 shadow-[0_2px_24px_-12px_rgba(16,42,67,0.18)]'
          : 'bg-white/0 border-b border-transparent'
      }`}
    >
      <nav className="container-page flex h-[68px] items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="shrink-0 rounded-md"
          aria-label="SafeNet Consults — home"
        >
          <Wordmark />
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => navigate(item.href)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? 'text-navy'
                  : 'text-ink-muted hover:text-navy'
              }`}
            >
              {item.label}
              {isActive(item.href) && (
                <span className="absolute inset-x-4 -bottom-px h-0.5 rounded-full bg-brand-500" />
              )}
            </button>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button to="/contact" size="md">
            Request a Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy hover:bg-cloud-100 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden border-t border-cloud-300/60 bg-white/95 backdrop-blur-md transition-[max-height,opacity] duration-300 ${
          open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container-page flex flex-col gap-1 py-4">
          {navItems.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => {
                navigate(item.href);
                setOpen(false);
              }}
              className={`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${
                isActive(item.href)
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-navy hover:bg-cloud-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="mt-2">
            <Button
              to="/contact"
              size="lg"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              Request a Consultation
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
