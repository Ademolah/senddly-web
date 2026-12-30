import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import senddlyNavbarLogo from '/images/Senddly-Navbar-07.png';


const NAV_LINKS = [
  { label: 'How it works', to: '/how-it-works' },
  { label: 'App tour', to: '/app' },
  { label: 'Cities', to: '/cities' },
  { label: 'Fleet', to: '/fleet' },
];

export function Navbar() {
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
        <Link to="/" onClick={() => setMenuOpen(false)}>
          <img
            src={senddlyNavbarLogo}
            alt="Senddly"
            className="h-8 w-auto object-contain"
          />
        </Link>


        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `border-b-2 py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-[#0B0F19] font-semibold text-[#0B0F19]'
                    : 'border-transparent text-[#4B5563] hover:text-[#0B0F19]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <NavLink
            to="/riders"
            className={({ isActive }) =>
              `rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? 'border-[#0B0F19] bg-[#F8F9FA] text-[#0B0F19]'
                  : 'border-[#E5E7EB] bg-white text-[#0B0F19] hover:border-[#0B0F19]'
              }`
            }
          >
            Deliver &amp; earn
          </NavLink>
          <Link
            to="/auth?mode=signup"
            className="rounded-lg bg-[#0B0F19] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937]"
          >
            Get started
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/auth?mode=signup"
            className="rounded-lg bg-[#0B0F19] px-3.5 py-2 text-xs font-semibold text-white"
          >
            Get started
          </Link>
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
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[46px] items-center text-sm font-semibold ${
                    isActive ? 'text-[#059669]' : 'text-[#0B0F19]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/riders"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex min-h-[46px] items-center text-sm font-semibold ${
                  isActive ? 'text-[#059669]' : 'text-[#0B0F19]'
                }`
              }
            >
              Deliver &amp; earn
            </NavLink>
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              to="/auth?mode=login"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#E5E7EB] px-3 text-sm font-semibold text-[#0B0F19]"
            >
              Sign in
            </Link>
            <Link
              to="/auth?mode=signup"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#0B0F19] px-3 text-sm font-semibold text-white"
            >
              Create account
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
