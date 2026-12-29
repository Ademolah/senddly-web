import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  MessageSquare,
  Navigation,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { AppWalkthrough } from '../components/AppWalkthrough';

const APP_FEATURES = [
  {
    icon: MapPin,
    title: 'Local Nigerian street & estate search',
    detail:
      'Self-hosted places autocomplete powered by Senddly, Overture, and OSM data across Lagos, Abuja, and Port Harcourt.',
  },
  {
    icon: MessageSquare,
    title: 'Per-trip dispatch chat & quick replies',
    detail:
      'Dedicated messaging per order ID with one-tap gate instructions, timestamps, read receipts, and direct calling.',
  },
  {
    icon: Navigation,
    title: 'Preferred turn-by-turn navigation',
    detail:
      'Riders hand off active routes directly to Google Maps, Waze, or Apple Maps (iOS) in one tap.',
  },
];

export function AppTourPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-[#E5E7EB] bg-[#F8F9FA] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
            Senddly mobile app
          </p>
          <h1 className="mt-3 max-w-3xl text-[34px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0B0F19] sm:text-5xl">
            Built for speed on{' '}
            <span className="font-serif text-[1.12em] font-normal italic">
              real city streets.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Sender booking, rider dispatch, in-app gate chat, and 4-digit PIN closure live in
            one clean Android and iOS experience.
          </p>
        </div>
      </section>

      <AppWalkthrough />

      <section className="border-y border-[#E5E7EB] bg-[#F8F9FA] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {APP_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.title}
                  className="rounded-xl border border-[#E5E7EB] bg-white p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#D1FAE5] bg-[#ECFDF5] text-[#059669]">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </div>
                  <h2 className="mt-5 text-lg font-bold tracking-[-0.02em] text-[#0B0F19]">
                    {feat.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{feat.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0B0F19] px-4 py-14 text-white sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#1E293B] bg-[#111827] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6EE7B7]">
              <Smartphone className="h-3.5 w-3.5" strokeWidth={2} />
              Android &amp; iOS - com.senddly.mobile
            </div>
            <h2 className="mt-5 text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
              Set up your account now and sign in directly on mobile.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              One verified Senddly email covers sender bookings, rider KYC onboarding, and
              fleet management across web and mobile.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Link
              to="/auth?mode=signup"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-[#0B0F19] hover:bg-[#E2E8F0]"
            >
              Create account
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link
              to="/auth?mode=login"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#334155] px-6 text-sm font-semibold text-white hover:border-white"
            >
              <ShieldCheck className="h-4 w-4 text-[#10B981]" />
              Sign in
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
