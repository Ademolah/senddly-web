import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ActionMode } from '../data/siteContent';

interface NavbarProps {
  onOpenAction: (mode: ActionMode) => void;
}

const NAV_LINKS = [
  { label: 'How it works', href: '#comparison' },
  { label: 'App tour', href: '#walkthrough' },
  { label: 'Cities', href: '#cities' },
  { label: 'Fleet', href: '#cities' },
];

export function Navbar({ onOpenAction }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-sm transition-colors duration-200 ${
        scrolled ? 'border-b border-[#E5E7EB]' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <a href="#top" className="flex items-center gap-2.5 text-[#0B0F19]">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0B0F19] text-sm font-extrabold tracking-tight text-white">
            S
          </span>
          <span className="text-[19px] font-extrabold tracking-[-0.03em]">
            Senddly<span className="text-[#059669]">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-[#4B5563] transition-colors hover:text-[#0B0F19]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={() => onOpenAction('deliver')}
            className="rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-semibold text-[#0B0F19] transition-colors hover:border-[#0B0F19]"
          >
            Deliver &amp; earn
          </button>
          <button
            type="button"
            onClick={() => onOpenAction('send')}
            className="rounded-lg bg-[#0B0F19] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937]"
          >
            Get started
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => onOpenAction('send')}
            className="rounded-lg bg-[#0B0F19] px-3.5 py-2 text-xs font-semibold text-white"
          >
            Get app
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#0B0F19]"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#E5E7EB] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col divide-y divide-[#ECEEF2]" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[46px] items-center text-sm font-semibold text-[#0B0F19]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAction('deliver');
              }}
              className="min-h-[44px] rounded-lg border border-[#E5E7EB] px-3 text-sm font-semibold text-[#0B0F19]"
            >
              Deliver &amp; earn
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAction('fleet');
              }}
              className="min-h-[44px] rounded-lg bg-[#0B0F19] px-3 text-sm font-semibold text-white"
            >
              Fleet partners
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
