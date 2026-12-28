import { Bike, Car, Truck } from 'lucide-react';
import { VEHICLE_SPECS, type VehicleKind } from '../data/siteContent';

function renderVehicleIcon(kind: VehicleKind) {
  if (kind === 'BIKE') {
    return <Bike className="h-5 w-5" strokeWidth={1.75} />;
  }
  if (kind === 'VAN') {
    return <Car className="h-5 w-5" strokeWidth={1.75} />;
  }
  return <Truck className="h-5 w-5" strokeWidth={1.75} />;
}

export function VehicleGrid() {
  return (
    <section id="vehicles" className="border-b border-[#E5E7EB] bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
              Vehicle size
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0B0F19] sm:text-4xl">
              Match every shipment to the right vehicle.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#4B5563]">
            From urgent documents across Victoria Island to bulk cartons heading out of
            warehouse hubs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 divide-y divide-[#E5E7EB] rounded-lg border border-[#E5E7EB] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
          {VEHICLE_SPECS.map((vehicle) => (
            <article key={vehicle.id} className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E7EB] bg-[#F8F9FA] text-[#0B0F19]">
                    {renderVehicleIcon(vehicle.id)}
                  </div>
                  <span className="tabular-nums text-xs font-semibold text-[#64748B]">
                    {vehicle.payload}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold tracking-[-0.02em] text-[#0B0F19]">
                  {vehicle.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#047857]">
                  {vehicle.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                  {vehicle.bestFor}
                </p>
              </div>

              <div className="mt-8 border-t border-[#ECEEF2] pt-4 text-xs font-medium text-[#64748B]">
                {vehicle.dispatchScope}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
