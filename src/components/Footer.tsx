import type { ActionMode } from '../data/siteContent';

interface FooterProps {
  onOpenAction: (mode: ActionMode) => void;
}

export function Footer({ onOpenAction }: FooterProps) {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white px-4 py-14 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5 text-[#0B0F19]">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0B0F19] text-sm font-extrabold text-white">
                S
              </span>
              <span className="text-[19px] font-extrabold tracking-[-0.03em]">
                Senddly<span className="text-[#059669]">.</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#4B5563]">
              Verified parcel dispatch across Lagos, Abuja, and Port Harcourt with upfront
              pricing and 4-digit PIN handover.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              <li>
                <a href="#comparison" className="hover:text-[#0B0F19]">
                  How it works
                </a>
              </li>
              <li>
                <a href="#walkthrough" className="hover:text-[#0B0F19]">
                  App tour
                </a>
              </li>
              <li>
                <a href="#cities" className="hover:text-[#0B0F19]">
                  Cities
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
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

          <div className="md:col-span-2">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Hubs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              <li>Lagos</li>
              <li>Abuja</li>
              <li>Port Harcourt</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-[#E5E7EB] pt-6 text-xs text-[#64748B] sm:flex-row">
          <p>&copy; 2026 Senddly. All rights reserved.</p>
          <p className="font-mono text-[11px]">Upfront pricing / Verified PIN handover</p>
        </div>
      </div>
    </footer>
  );
}
