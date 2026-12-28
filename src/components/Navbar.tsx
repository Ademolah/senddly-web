import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ActionMode } from '../data/siteContent';

interface NavbarProps {
  onOpenAction: (mode: ActionMode) => void;
}

const NAV_LINKS = [
  { label: 'How it works', href: '#roles' },
  { label: 'Vehicles', href: '#vehicles' },
  { label: 'Live dispatch', href: '#product' },
  { label: 'Cities & Fleet', href: '#cities' },
];

export function Navbar({ onOpenAction }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-white transition-colors duration-200 ${
        scrolled ? 'border-b border-[#E5E7EB]' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 text-[#0B0F19]">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0B0F19] text-sm font-bold tracking-tight text-white">
            S
          </span>
          <span className="text-[17px] font-bold tracking-[-0.025em]">Senddly</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4B5563] transition-colors hover:text-[#0B0F19]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => onOpenAction('deliver')}
            className="rounded-md px-3.5 py-2 text-sm font-semibold text-[#0B0F19] transition-colors hover:bg-[#F8F9FA]"
          >
            Deliver &amp; earn
          </button>
          <button
            type="button"
            onClick={() => onOpenAction('send')}
            className="rounded-md bg-[#0B0F19] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937]"
          >
            Get the app
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E7EB] text-[#0B0F19] md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#E5E7EB] bg-white px-5 py-5 md:hidden">
          <nav className="flex flex-col divide-y divide-[#ECEEF2]" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-medium text-[#111827]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAction('send');
              }}
              className="w-full rounded-md bg-[#0B0F19] px-4 py-3 text-sm font-semibold text-white"
            >
              Get the app
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAction('deliver');
              }}
              className="w-full rounded-md border border-[#E5E7EB] px-4 py-3 text-sm font-semibold text-[#0B0F19]"
            >
              Deliver &amp; earn
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
