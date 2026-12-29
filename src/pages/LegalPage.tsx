import { Link } from 'react-router-dom';

interface LegalPageProps {
  doc: 'terms' | 'privacy';
}

export function LegalPage({ doc }: LegalPageProps) {
  const isTerms = doc === 'terms';

  return (
    <div className="bg-white px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
          Senddly legal
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0B0F19] sm:text-4xl">
          {isTerms ? 'Terms of Service' : 'Privacy Policy'}
        </h1>
        <p className="mt-3 rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] px-4 py-3 text-xs text-[#4B5563]">
          Pre-launch summary template. Have qualified Nigerian legal counsel finalize these
          terms and NDPR disclosures before public launch.
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#4B5563]">
          {isTerms ? (
            <>
              <section>
                <h2 className="text-base font-bold text-[#0B0F19]">1. Platform scope</h2>
                <p className="mt-2">
                  Senddly connects senders, independent couriers, and fleet partners across
                  Lagos, Abuja, and Port Harcourt for parcel pickup, transit, and PIN-verified
                  delivery handover.
                </p>
              </section>
              <section>
                <h2 className="text-base font-bold text-[#0B0F19]">
                  2. Upfront offers &amp; handover PIN
                </h2>
                <p className="mt-2">
                  Senders review and accept displayed Naira fares prior to dispatch. Shipments
                  close only upon entry of the recipient 4-digit handover PIN.
                </p>
              </section>
              <section>
                <h2 className="text-base font-bold text-[#0B0F19]">
                  3. Courier &amp; fleet obligations
                </h2>
                <p className="mt-2">
                  Riders and fleet operators must maintain valid identity records, vehicle
                  documentation, insurance, and safe parcel handling standards.
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="text-base font-bold text-[#0B0F19]">
                  1. Information collected
                </h2>
                <p className="mt-2">
                  Senddly processes account contact details (name, email, phone), delivery
                  addresses, and for riders/fleets, identity and vehicle KYC records required
                  for platform safety and payout compliance.
                </p>
              </section>
              <section>
                <h2 className="text-base font-bold text-[#0B0F19]">
                  2. Protection of sensitive identifiers
                </h2>
                <p className="mt-2">
                  Sensitive identity values such as NIN references are protected via
                  server-side hashing and restricted operations review logs.
                </p>
              </section>
              <section>
                <h2 className="text-base font-bold text-[#0B0F19]">3. Communications</h2>
                <p className="mt-2">
                  Email addresses are used for authentication codes (6-digit OTPs), account
                  notices, and transactional shipment or payout receipts.
                </p>
              </section>
            </>
          )}
        </div>

        <div className="mt-10 border-t border-[#E5E7EB] pt-6">
          <Link to="/" className="text-sm font-semibold text-[#0B0F19] hover:text-[#059669]">
            &lt;- Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
