import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bike,
  Car,
  Navigation,
  ShieldCheck,
  Truck,
  Wallet,
} from 'lucide-react';
import { RIDER_REQUIREMENTS } from '../data/siteContent';

export function RidersPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-[#E5E7EB] bg-[#F8F9FA] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#047857]">
            Deliver &amp; earn
          </p>
          <h1 className="mt-4 max-w-3xl text-[34px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0B0F19] sm:text-5xl">
            Bring your bike, van, or truck.{' '}
            <span className="font-serif text-[1.12em] font-normal italic">
              Earn on verified trips.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Complete onboarding verification once, navigate with your preferred map app,
            protect every drop-off with confirmed recipient handover, and withdraw directly
            to your matched bank account.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/auth?mode=signup&role=rider"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0B0F19] px-6 text-sm font-semibold text-white hover:bg-[#1F2937]"
            >
              Create rider account
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <a
              href="#requirements"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#D1D5DB] bg-white px-6 text-sm font-semibold text-[#0B0F19] hover:border-[#0B0F19]"
            >
              What to prepare
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: Navigation,
              title: 'Preferred map handoff',
              detail: 'Open pickup and drop-off routes straight in Google Maps, Waze, or Apple Maps.',
            },
            {
              icon: ShieldCheck,
              title: 'Dispute-free handover',
              detail: 'Every delivery logs recipient confirmation before closing.',
            },
            {
              icon: Wallet,
              title: 'Verified bank payouts',
              detail: 'Withdraw directly to your approved bank account matched to your profile.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-xl border border-[#E5E7EB] p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#D1FAE5] bg-[#ECFDF5] text-[#059669]">
                  <Icon className="h-5 w-5" strokeWidth={1.85} />
                </div>
                <h2 className="mt-5 text-lg font-bold text-[#0B0F19]">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{item.detail}</p>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-14 max-w-7xl">
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] p-6 sm:grid-cols-3 sm:p-8">
            <div className="flex items-center gap-3">
              <Bike className="h-6 w-6 text-[#0B0F19]" />
              <div>
                <p className="text-sm font-bold text-[#0B0F19]">Bikes</p>
                <p className="text-xs text-[#64748B]">Inspected delivery box</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Car className="h-6 w-6 text-[#0B0F19]" />
              <div>
                <p className="text-sm font-bold text-[#0B0F19]">Vans</p>
                <p className="text-xs text-[#64748B]">Valid papers &amp; insurance</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Truck className="h-6 w-6 text-[#0B0F19]" />
              <div>
                <p className="text-sm font-bold text-[#0B0F19]">Trucks</p>
                <p className="text-xs text-[#64748B]">Roadworthy commercial loads</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="requirements"
        className="scroll-mt-20 border-t border-[#E5E7EB] bg-[#F8F9FA] px-4 py-16 sm:px-6 lg:px-10 lg:py-20"
      >
        <div className="mx-auto max-w-4xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
            Registration checklist
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0B0F19]">
            What to prepare before going online.
          </h2>

          <div className="mt-8 divide-y divide-[#E5E7EB] rounded-xl border border-[#E5E7EB] bg-white">
            {RIDER_REQUIREMENTS.map((req) => (
              <div key={req.step} className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-12 sm:p-6">
                <span className="font-mono text-xs font-bold text-[#059669] sm:col-span-2 sm:pt-0.5">
                  {req.step}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="text-base font-bold text-[#0B0F19]">{req.title}</h3>
                  <p className="mt-1 text-sm text-[#4B5563]">{req.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 rounded-lg border border-[#D1FAE5] bg-[#ECFDF5] px-4 py-3 text-xs leading-relaxed text-[#047857]">
            Once approved, every completed trip uses a one-time 4-digit recipient handover PIN
            to protect you against drop-off disputes.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/auth?mode=signup&role=rider"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0B0F19] px-6 text-sm font-semibold text-white hover:bg-[#1F2937]"
            >
              Start rider signup
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link
              to="/fleet"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#D1D5DB] bg-white px-6 text-sm font-semibold text-[#0B0F19] hover:border-[#0B0F19]"
            >
              Managing multiple vehicles?
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
