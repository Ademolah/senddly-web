import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Check, FileCheck2, ShieldCheck, Users } from 'lucide-react';
import { FLEET_CAPABILITIES, FLEET_COMPARE_ROWS } from '../data/siteContent';

const ICONS = [Building2, ShieldCheck, FileCheck2, Users];

export function FleetPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#0B0F19] px-4 py-14 text-white sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-md border border-[#065F46] bg-[#064E3B] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6EE7B7]">
            Fleet Partners
          </div>
          <h1 className="mt-5 max-w-3xl text-[34px] font-bold leading-[1.06] tracking-[-0.03em] sm:text-5xl">
            Run every bike, van, and truck{' '}
            <span className="font-serif text-[1.12em] font-normal italic">
              under one accountable network.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Built for logistics operators and high-volume brands running multiple vehicles
            across Lagos, Abuja, and Port Harcourt with structured vetting and audit logging.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/auth?mode=signup&role=fleet"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#059669] px-6 text-sm font-semibold text-white hover:bg-[#047857]"
            >
              Register a fleet
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link
              to="/cities"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#334155] px-6 text-sm font-semibold text-white hover:border-white"
            >
              View active cities
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
            Built for compliance
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0B0F19]">
            Clean operations without spreadsheets.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FLEET_CAPABILITIES.map((cap, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <article
                  key={cap.title}
                  className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#D1FAE5] bg-[#ECFDF5] text-[#059669]">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-[#0B0F19]">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{cap.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-[#E5E7EB] bg-[#F8F9FA] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0B0F19] sm:text-3xl">
            Single rider vs. Fleet partner
          </h2>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-[#E5E7EB] bg-[#F8F9FA]">
                <tr>
                  <th className="px-5 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                    Capability
                  </th>
                  <th className="px-5 py-3.5 text-xs font-bold text-[#4B5563]">
                    Single rider
                  </th>
                  <th className="px-5 py-3.5 text-xs font-bold text-[#047857]">
                    Fleet partner
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEEF2]">
                {FLEET_COMPARE_ROWS.map((row) => (
                  <tr key={row.capability}>
                    <td className="px-5 py-4 font-semibold text-[#0B0F19]">
                      {row.capability}
                    </td>
                    <td className="px-5 py-4 text-[#4B5563]">{row.individual}</td>
                    <td className="px-5 py-4 font-semibold text-[#0B0F19]">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="h-4 w-4 text-[#059669]" strokeWidth={2.2} />
                        {row.fleet}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Create operator account',
                detail: 'Choose Fleet during signup and verify your email with the 6-digit code.',
              },
              {
                num: '02',
                title: 'Prepare vehicles & riders',
                detail: 'Compile plate numbers, insurance papers, roadworthiness dates, and rider identity documents.',
              },
              {
                num: '03',
                title: 'Operations review & launch',
                detail: 'Senddly Operations approves verified units and records every status decision.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-[#E5E7EB] bg-white p-6"
              >
                <span className="font-mono text-xs font-bold text-[#059669]">{step.num}</span>
                <h3 className="mt-3 text-lg font-bold text-[#0B0F19]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
