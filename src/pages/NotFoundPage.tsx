import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[60vh] items-center bg-white px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#64748B]">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-[#0B0F19]">
          This route was not found.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
          Check the URL or head back to Senddly&apos;s home page or active city hubs.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0B0F19] px-5 text-sm font-semibold text-white"
          >
            Back to home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/cities"
            className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#D1D5DB] px-5 text-sm font-semibold text-[#0B0F19]"
          >
            Explore cities
          </Link>
        </div>
      </div>
    </section>
  );
}
