import { useState } from 'react';
import { ArrowRight, Package, ShieldCheck } from 'lucide-react';
import type { ActionMode } from '../data/siteContent';

interface CourierBannerProps {
  onOpenAction: (mode: ActionMode) => void;
}

export function CourierBanner({ onOpenAction }: CourierBannerProps) {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] lg:grid-cols-12">
        <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:p-12">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#64748B]">
              Launch access
            </p>
            <h2 className="mt-4 text-[30px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0B0F19] sm:text-4xl lg:text-[46px]">
              Ready to ship or earn?{' '}
              <span className="font-serif text-[1.12em] font-normal italic">
                Join Senddly today.
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Get direct access to our Android preview build, iOS launch notification, or
              rider and fleet onboarding queue across Lagos, Abuja, and Port Harcourt.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenAction('send')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0B0F19] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937]"
            >
              Get early access
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => onOpenAction('deliver')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#D1D5DB] bg-white px-6 py-3 text-sm font-semibold text-[#0B0F19] transition-colors hover:border-[#0B0F19]"
            >
              Apply as a rider
            </button>
          </div>
        </div>

        <div className="border-t border-[#E5E7EB] bg-[#ECEEF2] lg:col-span-5 lg:border-l lg:border-t-0">
          {!imageMissing ? (
            <div className="relative h-72 w-full sm:h-80 lg:h-full">
              <img
                src="/images/hero-courier.jpg"
                alt="Senddly rider beside delivery bike holding a parcel"
                className="h-full w-full object-cover object-top"
                onError={() => setImageMissing(true)}
              />
            </div>
          ) : (
            <div className="flex h-full min-h-[260px] flex-col justify-between bg-[#F3F5F8] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#D1D5DB] pb-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                  Field Photography
                </span>
                <ShieldCheck className="h-4 w-4 text-[#059669]" strokeWidth={2} />
              </div>
              <div className="my-6">
                <Package className="h-7 w-7 text-[#0B0F19]" strokeWidth={1.75} />
                <p className="mt-4 text-lg font-bold tracking-[-0.02em] text-[#0B0F19]">
                  Drop your courier portrait here
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                  Save your cropped rider image to{' '}
                  <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#0B0F19]">
                    public/images/hero-courier.jpg
                  </code>{' '}
                  and it renders automatically.
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#64748B]">
                4:5 editorial crop recommended
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
