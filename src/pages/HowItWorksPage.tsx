import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bike, Car, ChevronDown, Truck } from 'lucide-react';
import { ComparisonFlow } from '../components/ComparisonFlow';
import { FAQ_ITEMS, VEHICLE_CLASSES, type VehicleKind } from '../data/siteContent';

function VehicleIcon({ kind }: { kind: VehicleKind }) {
  if (kind === 'VAN') return <Car className="h-5 w-5" strokeWidth={1.8} />;
  if (kind === 'TRUCK') return <Truck className="h-5 w-5" strokeWidth={1.8} />;
  return <Bike className="h-5 w-5" strokeWidth={1.8} />;
}

export function HowItWorksPage() {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <div className="bg-white">
      <section className="border-b border-[#E5E7EB] bg-white px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
            How Senddly works
          </p>
          <h1 className="mt-4 max-w-3xl text-[34px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0B0F19] sm:text-5xl">
            Every delivery follows one{' '}
            <span className="font-serif text-[1.12em] font-normal italic">
              verified chain of custody.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            From picking the right vehicle size to comparing upfront offers and confirming
            the 4-digit handover PIN, both sides stay aligned at every milestone.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/auth?mode=signup&role=sender"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0B0F19] px-6 text-sm font-semibold text-white hover:bg-[#1F2937]"
            >
              Create sender account
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link
              to="/app"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#D1D5DB] bg-white px-6 text-sm font-semibold text-[#0B0F19] hover:border-[#0B0F19]"
            >
              View interactive app tour
            </Link>
          </div>
        </div>
      </section>

      <ComparisonFlow />

      <section className="border-b border-[#E5E7EB] bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
            Vehicle classes
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0B0F19] sm:text-4xl">
            Sized for envelopes through bulk freight.
          </h2>

          <div className="mt-10 grid grid-cols-1 divide-y divide-[#E5E7EB] rounded-xl border border-[#E5E7EB] md:grid-cols-3 md:divide-x md:divide-y-0">
            {VEHICLE_CLASSES.map((item) => (
              <article key={item.id} className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E7EB] bg-[#F8F9FA] text-[#0B0F19]">
                      <VehicleIcon kind={item.id} />
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#64748B]">
                      {item.capacityLabel}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#0B0F19]">{item.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-[#047857]">{item.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">{item.bestFor}</p>
                </div>
                <p className="mt-6 border-t border-[#ECEEF2] pt-4 text-xs font-medium text-[#64748B]">
                  {item.dispatchNote}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8F9FA] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
            Frequently asked
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0B0F19]">
            Clear answers before you ship.
          </h2>

          <div className="mt-8 divide-y divide-[#E5E7EB] rounded-xl border border-[#E5E7EB] bg-white">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-bold text-[#0B0F19] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-[#4B5563] sm:px-6">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
