import type { ActionMode } from '../data/siteContent';

interface FooterProps {
  onOpenAction: (mode: ActionMode) => void;
}

export function Footer({ onOpenAction }: FooterProps) {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <a href="#top" className="inline-flex items-center gap-2.5 text-[#0B0F19]">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0B0F19] text-sm font-bold text-white">
                S
              </span>
              <span className="text-[17px] font-bold tracking-[-0.025em]">Senddly</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#4B5563]">
              Reliable parcel dispatch across Lagos, Abuja, and Port Harcourt with upfront
              pricing and verified PIN handover.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              <li>
                <a href="#roles" className="hover:text-[#0B0F19]">
                  How it works
                </a>
              </li>
              <li>
                <a href="#vehicles" className="hover:text-[#0B0F19]">
                  Vehicles
                </a>
              </li>
              <li>
                <a href="#product" className="hover:text-[#0B0F19]">
                  Live dispatch
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Riders &amp; Fleets
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenAction('deliver')}
                  className="hover:text-[#0B0F19]"
                >
                  Deliver &amp; earn
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenAction('fleet')}
                  className="hover:text-[#0B0F19]"
                >
                  Register a fleet
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Cities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              <li>Lagos</li>
              <li>Abuja</li>
              <li>Port Harcourt</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#E5E7EB] pt-6 text-xs text-[#64748B] sm:flex-row">
          <p>&copy; 2026 Senddly. All rights reserved.</p>
          <p>Upfront pricing | Verified PIN handover</p>
        </div>
      </div>
    </footer>
  );
}
