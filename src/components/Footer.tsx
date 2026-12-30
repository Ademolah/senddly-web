import { Link } from 'react-router-dom';
import senddlyNavbarLogo from '/images/Senddly-Navbar-07.png';



export function Footer() {
 
  return (
    <footer className="border-t border-[#E5E7EB] bg-white px-4 py-14 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <Link to="/">
              <img
                src={senddlyNavbarLogo}
                alt="Senddly"
                className="h-8 w-auto object-contain"
              />
        </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#4B5563]">
              Verified parcel dispatch across Lagos, Abuja, and Port Harcourt with upfront
              pricing and confirmed doorstep delivery.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              <li>
                <Link to="/how-it-works" className="hover:text-[#0B0F19]">
                  How it works
                </Link>
              </li>
              <li>
                <Link to="/app" className="hover:text-[#0B0F19]">
                  App tour
                </Link>
              </li>
              <li>
                <Link to="/cities" className="hover:text-[#0B0F19]">
                  Cities
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Riders &amp; Fleets
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              <li>
                <Link to="/riders" className="hover:text-[#0B0F19]">
                  Deliver &amp; earn
                </Link>
              </li>
              <li>
                <Link to="/fleet" className="hover:text-[#0B0F19]">
                  Fleet partners
                </Link>
              </li>
              <li>
                <Link to="/auth?mode=signup&role=fleet" className="hover:text-[#0B0F19]">
                  Register a fleet
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Account &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              <li>
                <Link to="/auth?mode=login" className="hover:text-[#0B0F19]">
                  Sign in
                </Link>
              </li>
              <li>
                <Link to="/auth?mode=signup" className="hover:text-[#0B0F19]">
                  Create account
                </Link>
              </li>
              <li className="flex gap-4">
                <Link to="/terms" className="hover:text-[#0B0F19]">
                  Terms
                </Link>
                <Link to="/privacy" className="hover:text-[#0B0F19]">
                  Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-[#E5E7EB] pt-6 text-xs text-[#64748B] sm:flex-row">
          <p>&copy; 2026 Senddly. All rights reserved.</p>
          <p className="font-mono text-[11px]">Lagos / Abuja / Port Harcourt</p>
        </div>
      </div>
    </footer>
  );
}
