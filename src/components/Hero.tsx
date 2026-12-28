import { useState } from 'react';
import { ArrowRight, Package, ShieldCheck } from 'lucide-react';
import type { ActionMode } from '../data/siteContent';

interface HeroProps {
  onOpenAction: (mode: ActionMode) => void;
}

export function Hero({ onOpenAction }: HeroProps) {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <section id="top" className="border-b border-[#E5E7EB] bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-24">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
            Lagos / Abuja / Port Harcourt
          </p>

          <h1 className="mt-4 max-w-xl text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#0B0F19] sm:text-5xl lg:text-[56px]">
            Move anything across town, reliably.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#4B5563] sm:text-lg">
            Send parcels with upfront rider offers, verified PIN handover, and live tracking
            to the doorstep across bikes, vans, and trucks.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onOpenAction('send')}
              className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#0B0F19] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937]"
            >
              Send a package
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => onOpenAction('deliver')}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-6 py-3.5 text-sm font-semibold text-[#0B0F19] transition-colors hover:border-[#0B0F19] hover:bg-[#F8F9FA]"
            >
              Deliver &amp; earn
            </button>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 border-t border-[#E5E7EB] pt-6">
            <div className="pr-4">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Pricing
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#0B0F19] sm:text-base">
                Upfront offers
              </dd>
            </div>
            <div className="border-l border-[#E5E7EB] px-4">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Handover
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#0B0F19] sm:text-base">
                Verified PIN
              </dd>
            </div>
            <div className="border-l border-[#E5E7EB] pl-4">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Vehicles
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#0B0F19] sm:text-base">
                Bike, Van, Truck
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8F9FA]">
            {!imageMissing ? (
              <div className="relative aspect-[4/4.6] w-full">
                <img
                  src="/images/hero-courier.jpg"
                  alt="Senddly courier holding a parcel beside a delivery motorcycle"
                  className="h-full w-full object-cover object-top"
                  onError={() => setImageMissing(true)}
                />
                <div className="border-t border-[#E5E7EB] bg-white px-4 py-3 text-xs text-[#4B5563]">
                  Verified Senddly courier fleet -- Lagos dispatch operations
                </div>
              </div>
            ) : (
              <div className="flex aspect-[4/4.6] flex-col justify-between p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                    Dispatch Network
                  </span>
                  <span className="tabular-nums text-xs font-semibold text-[#0B0F19]">
                    NG / 2026
                  </span>
                </div>

                <div className="my-auto py-8">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-[#D1FAE5] bg-[#ECFDF5] text-[#059669]">
                    <Package className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <p className="mt-6 text-2xl font-bold tracking-[-0.025em] text-[#0B0F19]">
                    Door-to-door custody with verified handover.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                    Place your cropped courier photo at{' '}
                    <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#0B0F19]">
                      public/images/hero-courier.jpg
                    </code>{' '}
                    to render it directly in this frame.
                  </p>
                </div>

                <div className="space-y-3 border-t border-[#E5E7EB] pt-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#4B5563]">Identity verification</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#047857]">
                      <ShieldCheck className="h-4 w-4" strokeWidth={2} />
                      Tier 2 NIN
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#4B5563]">Active city hubs</span>
                    <span className="tabular-nums font-semibold text-[#0B0F19]">
                      LOS / ABV / PHC
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
