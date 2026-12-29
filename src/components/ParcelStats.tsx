import { PARCEL_STATS } from '../data/siteContent';

export function ParcelStats() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B0F19] sm:text-4xl lg:text-[42px]">
            We verify the riders, the routes, and the handover,{' '}
            <span className="font-serif text-[1.1em] font-normal italic tracking-[-0.01em] text-[#0B0F19]">
              so you don&apos;t have to.
            </span>
          </h2>
        </div>

        <div className="mt-9 rounded-xl border border-[#E5E7EB] bg-[#F8F9FA]">
          <div className="grid grid-cols-2 gap-x-2.5 gap-y-4 px-3 pb-4 pt-5 sm:gap-x-4 sm:gap-y-5 sm:px-5 sm:pt-7 lg:grid-cols-4 lg:gap-4 lg:pb-0 lg:pt-8">
            {PARCEL_STATS.map((stat) => (
              <article
                key={stat.id}
                tabIndex={0}
                className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-t-md border border-[#C9A882] bg-[#DEC2A1] px-2.5 pb-3 pt-4 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform hover:z-20 hover:-translate-y-1.5 hover:border-[#B08758] hover:shadow-[0_14px_24px_-16px_rgba(11,15,25,0.45)] focus-visible:z-20 focus-visible:-translate-y-1.5 focus-visible:border-[#0B0F19] focus-visible:outline-none active:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0 sm:px-3.5 sm:pb-4 sm:pt-5 lg:rounded-b-none lg:border-b lg:hover:-translate-y-3 lg:focus-visible:-translate-y-3"
              >
                <div
                  className="pointer-events-none absolute left-1/2 top-0 h-5 w-8 -translate-x-1/2 bg-[#C8A57D]/90 transition-colors duration-300 group-hover:bg-[#BD9568] sm:h-6 sm:w-10"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex h-full flex-col justify-between rounded-sm border border-[#E5E7EB] bg-white p-3 transition-colors duration-300 group-hover:border-[#D1D5DB] sm:p-4">
                  <div className="flex items-start justify-between gap-2">
                    <span className="tabular-nums text-[22px] font-extrabold leading-none tracking-[-0.03em] text-[#0B0F19] sm:text-[32px]">
                      {stat.value}
                    </span>

                    <div
                      className="hidden h-5 items-stretch gap-[2px] sm:flex"
                      aria-hidden="true"
                    >
                      {stat.barcode.map((w, idx) => (
                        <span
                          key={idx}
                          className="bg-[#0B0F19]/80"
                          style={{ width: `${w}px` }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 sm:mt-4">
                    <h3 className="text-xs font-bold text-[#0B0F19] sm:text-sm">
                      {stat.label}
                    </h3>
                    <p className="mt-1 text-[11px] leading-snug text-[#4B5563] sm:text-xs sm:leading-relaxed">
                      {stat.description}
                    </p>
                    <p className="mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                      {stat.sku}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="relative z-10 flex items-center justify-between rounded-b-[11px] border-t-[6px] border-[#0B0F19] bg-[#1E293B] px-3 py-1.5 sm:px-4">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E2E8F0]">
              Senddly Dispatch Standard
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6EE7B7]">
              Nigeria / 2026
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
