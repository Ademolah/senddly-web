import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, FileText, Printer, ShieldCheck } from 'lucide-react';

interface LegalPageProps {
  doc: 'terms' | 'privacy';
}

interface LegalBullet {
  label?: string;
  text: string;
}

interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: LegalBullet[];
  closing?: string;
}

const EFFECTIVE_DATE = 'December 29, 2026';
const DOC_VERSION = 'v1.0';
const SUPPORT_EMAIL = 'support@senddly.com';
const LEGAL_EMAIL = 'legal@senddly.com';
const PRIVACY_EMAIL = 'privacy@senddly.com';

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    number: '01',
    title: 'Acceptance of Terms and Eligibility',
    paragraphs: [
      'These Terms of Service ("Terms") govern your access to and use of the Senddly website, mobile applications, APIs, dispatch tools, and related services (collectively, the "Platform"). By creating an account, booking a delivery, submitting rider or fleet onboarding records, or otherwise using the Platform, you agree to be bound by these Terms and our Privacy Policy.',
      'You must be at least 18 years old and legally capable of entering into a binding contract under the laws of the Federal Republic of Nigeria. If you register or act on behalf of a business, merchant, or fleet company, you represent that you are authorized to bind that organization to these Terms.',
    ],
  },
  {
    id: 'scope',
    number: '02',
    title: 'Platform Role and Service Scope',
    paragraphs: [
      'Senddly operates a technology marketplace connecting individuals and businesses that need items moved ("Senders" and "Merchants") with independent dispatch riders ("Riders") and commercial fleet operators ("Fleet Partners") across supported Nigerian dispatch hubs, including Lagos, Abuja, and Port Harcourt.',
      'Supported vehicle classes include Bikes (motorcycles and bicycles), Mini Vans, and Trucks. Unless expressly agreed in a separate written enterprise contract signed by Senddly, Senddly provides scheduling, routing, pricing discovery, in-app communication, payment facilitation, and handover verification tools. Transportation itself is performed by independent Riders and Fleet Partners, not by Senddly as a common carrier.',
    ],
  },
  {
    id: 'accounts',
    number: '03',
    title: 'Accounts, Credentials, and Security',
    paragraphs: [
      'A single verified Senddly account grants access across our web portal and mobile application (Android and iOS). When registering, you must provide accurate, current, and complete information, including your legal first and last name matching your government-issued identification, a reachable Nigerian mobile number, and a valid email address.',
    ],
    bullets: [
      {
        label: 'Account confidentiality',
        text: 'You are responsible for safeguarding your password, email verification codes, and device access, and for all activity conducted under your account.',
      },
      {
        label: 'Single-identity rule',
        text: 'Accounts are personal to the registered individual or legal entity. You may not share, rent, sell, or transfer your account, or maintain duplicate accounts to bypass verification, suspensions, or limits.',
      },
      {
        label: 'Unauthorized access',
        text: 'Notify support@senddly.com promptly if you suspect unauthorized access, loss of a registered device, or incorrect account activity.',
      },
    ],
  },
  {
    id: 'onboarding',
    number: '04',
    title: 'Courier and Fleet Partner Onboarding',
    paragraphs: [
      'Riders and Fleet Partners act as independent contractors and independent businesses. Nothing in these Terms creates an employment, partnership, joint venture, or agency relationship between Senddly and any Rider or Fleet Partner.',
    ],
    bullets: [
      {
        label: 'Verification review',
        text: 'Before accepting dispatch jobs, Riders must complete identity verification, provide at least one verifiable guarantor contact, and pass Senddly Operations review. Delivery boxes may be inspected and logged prior to activation.',
      },
      {
        label: 'Vehicle compliance',
        text: 'Motorcycles, mini vans, and trucks require accurate plate details, valid insurance, and roadworthiness documentation kept current at all times. Bicycles are exempt from motorized plate, roadworthiness, and insurance document requirements, but must still meet carrier safety standards.',
      },
      {
        label: 'Fleet accountability',
        text: 'Fleet Partners are responsible for verifying the eligibility, conduct, insurance coverage, and document renewals of every rider and vehicle registered under their commercial account.',
      },
      {
        label: 'Approval decisions',
        text: 'Senddly may approve, decline, restrict, or revoke dispatch access where documentation expires, fails review, or raises safety, fraud, or service-quality concerns.',
      },
    ],
  },
  {
    id: 'bookings',
    number: '05',
    title: 'Bookings, Upfront Offers, and Pricing',
    paragraphs: [
      'When submitting a delivery request, Senders must enter accurate pickup and drop-off addresses, select the appropriate vehicle class for the item weight and dimensions, and include clear gate, floor, or recipient instructions.',
      'Available Riders submit upfront offers displayed in Nigerian Naira (NGN) alongside estimated proximity and profile information. Accepting an offer creates a binding dispatch request at the quoted fare shown in-app. Additional charges, where applicable (such as approved route changes, extended waiting time, or failed-delivery returns), will be clearly disclosed in the Platform.',
    ],
  },
  {
    id: 'payments',
    number: '06',
    title: 'Payments, Escrow, Wallets, and Payouts',
    paragraphs: [
      'Payments on Senddly are processed through licensed Nigerian payment processors and displayed in Naira (NGN). By authorizing a payment, you confirm that you are entitled to use the selected payment method.',
    ],
    bullets: [
      {
        label: 'Protected escrow',
        text: 'Trip funds may be held in escrow upon dispatch confirmation and released to the Rider or Fleet Partner wallet after verified delivery completion in accordance with Platform settlement rules.',
      },
      {
        label: 'Bank payouts',
        text: 'Withdrawals are paid solely to verified Nigerian bank accounts matching the approved account holder details. Payout timelines depend on bank settlement networks and compliance checks.',
      },
      {
        label: 'Holds and reversals',
        text: 'Senddly may place temporary wallet freezes or payment holds where required to investigate chargebacks, suspected fraud, disputed deliveries, duplicate credits, or regulatory requests.',
      },
    ],
  },
  {
    id: 'handover',
    number: '07',
    title: 'Pickup, Transit, and Handover Verification',
    paragraphs: [
      'Senders are responsible for packaging items securely for urban transit and ensuring the named recipient is reachable at the drop-off location. Fragile, liquid, or high-value items must be properly protected and accurately described before dispatch.',
      'To protect Senders, recipients, and Riders from delivery disputes, trips close only after the recipient confirms receipt using the Platform handover verification code provided for that order. Senders and recipients should share that code only once the package is physically received and inspected for obvious outer damage.',
      'In-app trip chat and call handoffs are tied directly to the order ID and must be used respectfully solely to coordinate pickup and drop-off logistics.',
    ],
  },
  {
    id: 'prohibited',
    number: '08',
    title: 'Prohibited and Restricted Items',
    paragraphs: [
      'You must not use Senddly to request, transport, or conceal any item prohibited by Nigerian law or unsuitable for urban courier transit. Prohibited items include:',
    ],
    bullets: [
      { text: 'Illegal drugs, controlled narcotics, unprescribed pharmaceuticals, or contraband.' },
      { text: 'Firearms, ammunition, weapons, explosives, fireworks, or weapon components.' },
      { text: 'Flammable, corrosive, toxic, radioactive, or otherwise hazardous chemicals and fuel containers.' },
      { text: 'Bulk cash, negotiable bearer instruments, bullion, stolen property, or counterfeit goods.' },
      { text: 'Live animals, human remains, or improperly sealed biological or perishable waste.' },
      { text: 'Any item exceeding the safe load capacity of the booked Bike, Mini Van, or Truck.' },
    ],
    closing:
      'Riders may decline any parcel reasonably suspected of violating this section and notify Senddly Operations. Accounts linked to prohibited shipments may be suspended immediately and reported to competent authorities where legally required.',
  },
  {
    id: 'conduct',
    number: '09',
    title: 'Acceptable Use and Platform Integrity',
    paragraphs: [
      'All users agree to act lawfully, honestly, and safely when interacting on or through Senddly. You must not:',
    ],
    bullets: [
      { text: 'Bypass active Senddly orders to arrange off-platform settlement for matched trips.' },
      { text: 'Harass, threaten, discriminate against, or endanger riders, senders, recipients, gate staff, or support personnel.' },
      { text: 'Submit false claims, forged vehicle papers, mismatched identity details, or manipulated delivery confirmations.' },
      { text: 'Probe, scrape, reverse engineer, disrupt, or attempt unauthorized access to Senddly systems, APIs, or other users accounts.' },
    ],
  },
  {
    id: 'disputes',
    number: '10',
    title: 'Cancellations, Disputes, and Limitation of Liability',
    paragraphs: [
      'Senders and Riders may cancel bookings before pickup according to the cancellation rules shown inside the app. Repeated last-minute cancellations or no-shows after a Rider is dispatched may trigger cancellation fees or temporary dispatch restrictions.',
      'Any claim concerning missing, delayed, or damaged goods must be reported to support@senddly.com within 24 hours of the scheduled or recorded delivery time, including the order reference ID, description, and supporting photos. Senddly will review trip timestamps, chat records, and handover verification logs in good faith to help resolve the dispute.',
      'To the maximum extent permitted by Nigerian law, the Platform is provided on an "as is" and "as available" basis without implied warranties of uninterrupted uptime or specific transit durations affected by traffic, weather, estate access, or road closures. Neither Senddly nor its officers will be liable for indirect, incidental, special, consequential, or lost-profit damages. Subject to mandatory statutory consumer rights under the Federal Competition and Consumer Protection Act (FCCPA) 2018 and other applicable Nigerian laws, Senddly aggregate direct liability arising from any single booking will not exceed the Platform service fees collected for that booking.',
    ],
  },
  {
    id: 'ip',
    number: '11',
    title: 'Intellectual Property',
    paragraphs: [
      'The Senddly name, wordmark, visual identity, website, mobile applications, routing interfaces, software, and content (excluding user-submitted data and third-party map tiles) are owned by or licensed to Senddly and protected under applicable intellectual property laws. You receive a limited, revocable, non-exclusive license to use the Platform strictly as permitted by these Terms.',
      'If you send product feedback or feature suggestions, you grant Senddly a perpetual, royalty-free right to use them to improve the Platform without obligation or compensation.',
    ],
  },
  {
    id: 'termination',
    number: '12',
    title: 'Suspension, Account Deletion, and Termination',
    paragraphs: [
      'You may stop using Senddly and request account deletion at any time through the app settings or by contacting support@senddly.com. Deletion requests may be held briefly while active trips, pending wallet settlements, chargebacks, or open disputes are resolved.',
      'Senddly may suspend or permanently terminate access where a user breaches these Terms, fails verification, presents a safety or fraud risk, allows mandatory vehicle documents to lapse, or triggers a legal or regulatory order. Sections regarding payments owed, prohibited items, liability limits, intellectual property, and governing law survive termination.',
    ],
  },
  {
    id: 'law',
    number: '13',
    title: 'Governing Law and Dispute Resolution',
    paragraphs: [
      'These Terms are governed by and construed in accordance with the laws of the Federal Republic of Nigeria, without regard to conflict-of-laws rules.',
      'Before initiating formal proceedings, both parties agree to attempt good-faith informal resolution by sending a written summary of the dispute to legal@senddly.com. If the dispute is not resolved within 30 days of notice, it shall be submitted to the exclusive jurisdiction of the competent courts of Lagos State, Nigeria, unless both parties agree in writing to mediation or arbitration seated in Lagos.',
    ],
  },
  {
    id: 'changes',
    number: '14',
    title: 'Updates to These Terms and Contact Details',
    paragraphs: [
      'We may update these Terms from time to time to reflect new features, city hubs, pricing disclosures, or legal requirements. Material updates will be posted on this page with a revised effective date and, where appropriate, notified via email or in-app notice. Continued use of the Platform after the effective date constitutes acceptance of the revised Terms.',
      'Questions regarding these Terms may be sent to legal@senddly.com. General booking, account, or dispute inquiries may be sent to support@senddly.com.',
    ],
  },
];

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'controller',
    number: '01',
    title: 'Who We Are and Scope',
    paragraphs: [
      'This Privacy Policy explains how Senddly ("we", "us", "our") collects, uses, stores, shares, and protects personal data when you visit our website, create an account, use our mobile application, or interact with our dispatch operations in Nigeria.',
      'We process personal data in accordance with the Nigeria Data Protection Act (NDPA) 2023 and applicable regulatory guidelines issued by the Nigeria Data Protection Commission (NDPC).',
    ],
  },
  {
    id: 'data-collected',
    number: '02',
    title: 'Personal Data We Collect',
    paragraphs: [
      'The categories of personal data we collect depend on whether you use Senddly as a Sender, Merchant, Rider, Fleet Partner, or website visitor:',
    ],
    bullets: [
      {
        label: 'Account and contact details',
        text: 'Legal first and last name, email address, Nigerian phone number, account role, selected launch hub city, business or fleet name, and profile photo where provided.',
      },
      {
        label: 'Verification and compliance records',
        text: 'For verified merchants, Riders, and Fleet Partners: government-issued identity verification details, guarantor names and phone numbers, vehicle plate and model information, roadworthiness and insurance records, and delivery box inspection statuses.',
      },
      {
        label: 'Delivery, location, and communications data',
        text: 'Pickup and drop-off addresses, estate or gate instructions, recipient name and contact number, live trip location coordinates for active couriers, order status timestamps, delivery confirmation events, and in-app trip chat messages.',
      },
      {
        label: 'Payments and wallet ledger',
        text: 'Trip fares, wallet balances, escrow statuses, transaction references, and verified Nigerian bank account details used for payouts. Card details are handled directly by licensed payment processors and are not stored on Senddly servers.',
      },
      {
        label: 'Device and technical telemetry',
        text: 'IP address, browser or mobile OS type, app version, crash and error diagnostics, push notification tokens, and authentication session identifiers.',
      },
    ],
  },
  {
    id: 'how-used',
    number: '03',
    title: 'How We Use Personal Data',
    bullets: [
      { text: 'Create, authenticate, and maintain your web and mobile accounts, including sending email verification codes and password reset notices.' },
      { text: 'Match delivery requests with available Riders, display upfront offers, support street and estate address lookup, and provide route handoffs to preferred navigation apps.' },
      { text: 'Coordinate pickups and drop-offs through per-trip chat, push notifications, and handover confirmation records.' },
      { text: 'Verify rider and fleet eligibility, track vehicle document expiries, maintain operations review audit logs, and protect against fraud or account misuse.' },
      { text: 'Process trip payments, escrow releases, refunds, wallet records, and matched bank payouts.' },
      { text: 'Investigate delivery disputes, damage reports, safety incidents, and customer support inquiries.' },
      { text: 'Comply with tax, financial accounting, consumer protection, and lawful regulatory obligations.' },
    ],
  },
  {
    id: 'lawful-bases',
    number: '04',
    title: 'Lawful Bases for Processing',
    paragraphs: [
      'Under the NDPA 2023, we rely on one or more of the following lawful bases depending on the context:',
    ],
    bullets: [
      {
        label: 'Performance of a contract',
        text: 'To open your account, dispatch booked deliveries, facilitate trip chat, confirm handovers, and settle payments or payouts.',
      },
      {
        label: 'Legal obligation',
        text: 'To perform required identity and compliance checks, retain financial records, respond to valid court or regulatory orders, and prevent prohibited shipments.',
      },
      {
        label: 'Legitimate interests',
        text: 'To secure the Platform, prevent fraud and duplicate accounts, audit rider approval workflows, improve routing reliability, and resolve disputes fairly.',
      },
      {
        label: 'Consent',
        text: 'Where required for device permissions (such as mobile location access or push notifications) and any optional promotional communications. You may withdraw consent at any time via device settings or email.',
      },
    ],
  },
  {
    id: 'sharing',
    number: '05',
    title: 'How We Share Personal Data',
    paragraphs: [
      'We do not sell your personal data. We share information only to the extent reasonably necessary for the purposes below:',
    ],
    bullets: [
      {
        label: 'Active delivery counterparties',
        text: 'When an offer is accepted, Senders, recipients, and assigned Riders receive limited details (such as first name, vehicle details, route, phone contact, and order chat) strictly needed to complete the trip.',
      },
      {
        label: 'Fleet Partners',
        text: 'If you ride under a registered Fleet Partner, that operator may view onboarding compliance statuses, vehicle assignments, and operational trip records relevant to their fleet.',
      },
      {
        label: 'Service providers and processors',
        text: 'Cloud hosting, authentication, database, transactional email, push notification, mapping/places, identity verification, and licensed payment processing providers acting under written confidentiality and security terms.',
      },
      {
        label: 'Legal, safety, and corporate transitions',
        text: 'Law enforcement, regulators, or courts where required by law or necessary to protect life, property, or legal rights; or a successor entity in the event of a merger, acquisition, or asset sale subject to equivalent privacy safeguards.',
      },
    ],
  },
  {
    id: 'transfers',
    number: '06',
    title: 'Cross-Border Data Transfers',
    paragraphs: [
      'Some of our vetted cloud, authentication, email delivery, and mobile notification infrastructure operates outside Nigeria. Whenever personal data is transferred internationally, we apply safeguards recognized under the NDPA 2023, including contractual data protection commitments, strict access limitation, and encryption in transit.',
    ],
  },
  {
    id: 'retention',
    number: '07',
    title: 'Data Retention and Account Deletion',
    paragraphs: [
      'We retain personal data only for as long as needed to deliver our services, maintain safety records, resolve disputes, and satisfy Nigerian statutory retention requirements.',
    ],
    bullets: [
      {
        label: 'Account and delivery records',
        text: 'Retained while your account remains active and archived or anonymized following deletion, except where records must be kept longer for audit or dispute defense.',
      },
      {
        label: 'Financial and tax ledgers',
        text: 'Payment references, escrow records, invoices, and payout histories are retained as required by applicable financial, tax, and anti-fraud laws.',
      },
      {
        label: 'Verification and operations logs',
        text: 'Identity review outcomes, vehicle compliance histories, and safety incident records are kept under restricted access for legally mandated and fraud-prevention periods.',
      },
    ],
  },
  {
    id: 'security',
    number: '08',
    title: 'Security Safeguards',
    paragraphs: [
      'We maintain administrative, technical, and organizational measures designed to protect personal data against unauthorized access, alteration, loss, or disclosure. These safeguards include encrypted network transport, authenticated session controls, role-based access restrictions, separated handling of sensitive verification records, rate limiting, and audit logging of administrative actions.',
      'No internet-connected system can be guaranteed 100 percent impenetrable. If a personal data breach occurs that is likely to risk your rights and freedoms, we will take prompt containment steps and notify affected individuals and the NDPC as required by the NDPA 2023.',
    ],
  },
  {
    id: 'rights',
    number: '09',
    title: 'Your Privacy Rights Under Nigerian Law',
    paragraphs: [
      'Subject to applicable legal exemptions, you have the right to:',
    ],
    bullets: [
      { text: 'Request access to a copy of the personal data we hold about you.' },
      { text: 'Request correction of inaccurate or incomplete profile details.' },
      { text: 'Request deletion of your personal data or account, subject to unresolved trips, open disputes, or mandatory retention duties.' },
      { text: 'Restrict or object to specific processing activities, or request portability of data provided under contract or consent.' },
      { text: 'Withdraw consent previously granted for location permissions, push notifications, or optional communications.' },
      { text: 'Lodge a complaint with the Nigeria Data Protection Commission (NDPC) if you believe your rights have been infringed.' },
    ],
    closing:
      'To exercise any of these rights, write to privacy@senddly.com from your registered email address so we can verify your identity before fulfilling the request.',
  },
  {
    id: 'children',
    number: '10',
    title: 'Minors and Age Restrictions',
    paragraphs: [
      'Senddly is intended solely for individuals aged 18 and older. We do not knowingly collect personal data from children or minors. If we learn that an account belongs to someone under 18, we will suspend access and delete associated personal data subject to legal obligations.',
    ],
  },
  {
    id: 'cookies',
    number: '11',
    title: 'Cookies and Local Browser Storage',
    paragraphs: [
      'Our website uses strictly necessary browser storage and session mechanisms to keep you signed in, remember navigation state, prevent cross-site abuse, and maintain responsive performance. We do not use intrusive third-party behavioral advertising cookies on authenticated account screens. You may clear or restrict browser storage in your browser settings, though doing so may prevent sign-in features from working properly.',
    ],
  },
  {
    id: 'contact',
    number: '12',
    title: 'Policy Updates and Data Protection Contact',
    paragraphs: [
      'We may revise this Privacy Policy periodically as Senddly expands features or regulatory guidance evolves. Changes will be published here with an updated effective date, and significant updates will be communicated via email or in-app notice.',
      'For privacy questions, NDPA requests, or complaints, contact our privacy team at privacy@senddly.com. For general support, email support@senddly.com.',
    ],
  },
];

export function LegalPage({ doc }: LegalPageProps) {
  const location = useLocation();
  const isTerms = doc === 'terms';
  const sections = isTerms ? TERMS_SECTIONS : PRIVACY_SECTIONS;

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [doc, location.hash]);

  return (
    <div className="bg-white">
      <section className="border-b border-[#E5E7EB] bg-[#F8F9FA] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#0B0F19]"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
              Back to home
            </Link>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-lg border border-[#D1D5DB] bg-white p-0.5">
                <Link
                  to="/terms"
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors ${
                    isTerms
                      ? 'bg-[#0B0F19] text-white'
                      : 'text-[#4B5563] hover:text-[#0B0F19]'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" strokeWidth={2} />
                  Terms
                </Link>
                <Link
                  to="/privacy"
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors ${
                    !isTerms
                      ? 'bg-[#0B0F19] text-white'
                      : 'text-[#4B5563] hover:text-[#0B0F19]'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
                  Privacy
                </Link>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3 text-xs font-semibold text-[#0B0F19] transition-colors hover:border-[#0B0F19] sm:inline-flex"
              >
                <Printer className="h-3.5 w-3.5" strokeWidth={2} />
                Print
              </button>
            </div>
          </div>

          <div className="mt-8 max-w-3xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#047857]">
              Senddly Legal / {DOC_VERSION}
            </p>
            <h1 className="mt-3 text-[34px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0B0F19] sm:text-5xl">
              {isTerms ? 'Terms of Service' : 'Privacy Policy'}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              {isTerms
                ? 'The binding terms governing bookings, dispatch partnerships, fleet accounts, payments, and confirmed delivery across Senddly.'
                : 'How Senddly collects, uses, safeguards, and honors your rights over personal data across Nigeria under the NDPA 2023.'}
            </p>

            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#E5E7EB] pt-5 text-xs">
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                  Effective date
                </dt>
                <dd className="mt-1 font-semibold text-[#0B0F19]">{EFFECTIVE_DATE}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                  Jurisdiction
                </dt>
                <dd className="mt-1 font-semibold text-[#0B0F19]">
                  Federal Republic of Nigeria
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                  Contact
                </dt>
                <dd className="mt-1 font-semibold text-[#0B0F19]">
                  <a
                    href={`mailto:${isTerms ? LEGAL_EMAIL : PRIVACY_EMAIL}`}
                    className="underline hover:text-[#059669]"
                  >
                    {isTerms ? LEGAL_EMAIL : PRIVACY_EMAIL}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3 print:hidden">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                Contents
              </p>
              <nav
                aria-label="Document sections"
                className="mt-3 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1"
              >
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-baseline gap-2.5 rounded-md px-2 py-1.5 text-xs font-medium text-[#4B5563] transition-colors hover:bg-[#F8F9FA] hover:text-[#0B0F19]"
                  >
                    <span className="font-mono text-[10px] font-semibold text-[#059669]">
                      {section.number}
                    </span>
                    <span className="leading-snug">{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <article className="max-w-3xl space-y-10 lg:col-span-9">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 border-b border-[#ECEEF2] pb-9 last:border-b-0 last:pb-0"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-bold text-[#059669]">
                    {section.number}
                  </span>
                  <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0B0F19] sm:text-2xl">
                    {section.title}
                  </h2>
                </div>

                {section.paragraphs && (
                  <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#374151] sm:text-[15px]">
                    {section.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}

                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#374151] sm:text-[15px]">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-[#0B0F19]"
                          aria-hidden="true"
                        />
                        <span>
                          {bullet.label ? (
                            <>
                              <strong className="font-semibold text-[#0B0F19]">
                                {bullet.label}:{' '}
                              </strong>
                              {bullet.text}
                            </>
                          ) : (
                            bullet.text
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.closing && (
                  <p className="mt-4 rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] px-4 py-3 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                    {section.closing}
                  </p>
                )}
              </section>
            ))}

            <div className="rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] p-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#047857]">
                Need assistance?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#064E3B]">
                Reach our legal team at{' '}
                <a href={`mailto:${LEGAL_EMAIL}`} className="font-semibold underline">
                  {LEGAL_EMAIL}
                </a>
                , privacy inquiries at{' '}
                <a href={`mailto:${PRIVACY_EMAIL}`} className="font-semibold underline">
                  {PRIVACY_EMAIL}
                </a>
                , or customer support at{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold underline">
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[#0B0F19] print:hidden">
                <Link to={isTerms ? '/privacy' : '/terms'} className="underline hover:text-[#059669]">
                  Read {isTerms ? 'Privacy Policy' : 'Terms of Service'}
                </Link>
                <Link to="/auth?mode=signup" className="underline hover:text-[#059669]">
                  Create account
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
