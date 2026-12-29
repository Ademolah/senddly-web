import { Link } from 'react-router-dom';
import { ArrowRight, Bike, Car, Check, MapPin, Truck } from 'lucide-react';
import { CITY_DETAILS, type VehicleKind } from '../data/siteContent';

function VehicleBadge({ kind }: { kind: VehicleKind }) {
  const Icon = kind === 'VAN' ? Car : kind === 'TRUCK' ? Truck : Bike;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0B0F19]">
      <Icon className="h-3.5 w-3.5 text-[#059669]" strokeWidth={2} />
      {kind}
    </span>
  );
}

export function CitiesPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#0B0F19] px-4 py-14 text-white sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6EE7B7]">
            Active dispatch hubs
          </p>
          <h1 className="mt-4 max-w-3xl text-[34px] font-bold leading-[1.06] tracking-[-0.03em] sm:text-5xl">
            Lagos, Abuja &amp; Port Harcourt,{' '}
            <span className="font-serif text-[1.12em] font-normal italic">
              mapped for real deliveries.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Every active hub supports upfront Bike, Van, and Truck offers, street-level
            address autocomplete, per-trip gate chat, and 4-digit PIN closure.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {CITY_DETAILS.map((city) => (
              <a
                key={city.code}
                href={`#${city.code}`}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#334155] bg-[#111827] px-4 font-mono text-xs font-semibold text-white transition-colors hover:border-[#10B981]"
              >
                <span className="text-[#6EE7B7]">{city.code}</span>
                <span className="font-sans">{city.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-7xl space-y-6">
          {CITY_DETAILS.map((city) => (
            <article
              key={city.code}
              id={city.code}
              className="scroll-mt-24 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-sm bg-[#0B0F19] px-2.5 py-1 font-mono text-xs font-bold tracking-[0.08em] text-white">
                      {city.code}
                    </span>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#047857]">
                      Active Hub
                    </span>
                  </div>

                  <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B0F19]">
                    {city.name}
                  </h2>
                  <p className="mt-1.5 text-sm font-semibold text-[#047857]">
                    {city.headline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                    {city.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {city.vehicles.map((v) => (
                      <VehicleBadge key={v} kind={v} />
                    ))}
                  </div>

                  <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                    <Link
                      to={`/auth?mode=signup&role=sender&city=${city.code}`}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B0F19] px-5 text-sm font-semibold text-white hover:bg-[#1F2937]"
                    >
                      Ship in {city.name}
                      <ArrowRight className="h-4 w-4" strokeWidth={2} />
                    </Link>
                    <Link
                      to={`/auth?mode=signup&role=rider&city=${city.code}`}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D1D5DB] px-5 text-sm font-semibold text-[#0B0F19] hover:border-[#0B0F19]"
                    >
                      Ride in {city.name}
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 lg:border-l lg:border-[#ECEEF2] lg:pl-8">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                    <MapPin className="h-3.5 w-3.5 text-[#059669]" />
                    Core dispatch zones
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {city.zones.map((zone) => (
                      <div
                        key={zone}
                        className="rounded-lg border border-[#ECEEF2] bg-[#F8F9FA] px-3 py-2.5 text-xs font-semibold text-[#111827]"
                      >
                        {zone}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-[#D1FAE5] bg-[#ECFDF5] p-4 text-xs font-medium text-[#047857]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.2} />
                    <span>{city.hubNote}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#E5E7EB] bg-[#F8F9FA] px-4 py-14 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#0B0F19]">
              Operating across multiple corridors?
            </h2>
            <p className="mt-1.5 text-sm text-[#4B5563]">
              Register your fleet to onboard bikes, vans, trucks, and riders together.
            </p>
          </div>
          <Link
            to="/fleet"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#059669] px-6 text-sm font-semibold text-white hover:bg-[#047857]"
          >
            Explore fleet partners
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>
      </section>
    </div>
  );
}
