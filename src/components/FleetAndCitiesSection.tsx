import { ArrowRight, Check } from 'lucide-react';
import {
  CITY_COVERAGE,
  FLEET_CAPABILITIES,
  type ActionMode,
} from '../data/siteContent';

interface FleetAndCitiesSectionProps {
  onOpenAction: (mode: ActionMode) => void;
}

export function FleetAndCitiesSection({ onOpenAction }: FleetAndCitiesSectionProps) {
  return (
    <section id="cities" className="bg-[#0B0F19] text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 border-b border-[#1F2937] pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#94A3B8]">
              Coverage
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Operating across Nigeria&apos;s major commercial hubs.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              Local dispatch corridors staffed with vetted independent riders and registered
              partner fleets.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#1F2937] border border-[#1F2937] sm:rounded-lg lg:col-span-7">
            {CITY_COVERAGE.map((city) => (
              <div
                key={city.code}
                className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="tabular-nums text-xs font-bold tracking-[0.1em] text-[#10B981]">
                      {city.code}
                    </span>
                    <h3 className="text-lg font-bold text-white">{city.name}</h3>
                  </div>
                  <p className="mt-1.5 text-sm text-[#94A3B8]">{city.corridors}</p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-[#CBD5E1]">
                  {city.availability}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#94A3B8]">
              Fleet operations
            </p>
            <h3 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
              Scale from one dispatch bike to an entire commercial fleet.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              Register multiple bikes, vans, trucks, and drivers under strict compliance
              checks designed to protect both senders and operators.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onOpenAction('fleet')}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#0B0F19] transition-colors hover:bg-[#F3F4F6]"
              >
                Register a fleet
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => onOpenAction('send')}
                className="inline-flex items-center justify-center rounded-md border border-[#374151] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
              >
                Get the app
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ul className="divide-y divide-[#1F2937] rounded-lg border border-[#1F2937]">
              {FLEET_CAPABILITIES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-5 text-sm text-[#E5E7EB]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                    strokeWidth={2.25}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
