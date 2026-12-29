import { useEffect, useState } from 'react';
import { ArrowRight, Bike, Car, Check, ShieldCheck, Truck } from 'lucide-react';
import { HERO_ORDERS, type ActionMode, type RoutePoint, type VehicleKind } from '../data/siteContent';

interface HeroProps {
  onOpenAction: (mode: ActionMode) => void;
}

function pointsToSvgPath(points: RoutePoint[]): string {
  return points
    .map((point, idx) => `${idx === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ');
}

function getMarkerPosition(points: RoutePoint[], ratio: number): RoutePoint {
  if (points.length < 2) return points[0] ?? { x: 0, y: 0 };
  const segments: number[] = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i += 1) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    const len = Math.hypot(dx, dy);
    segments.push(len);
    total += len;
  }
  const target = Math.max(0, Math.min(1, ratio)) * total;
  let walked = 0;
  for (let i = 0; i < segments.length; i += 1) {
    const segLen = segments[i];
    if (walked + segLen >= target || i === segments.length - 1) {
      const local = segLen === 0 ? 0 : (target - walked) / segLen;
      return {
        x: points[i].x + (points[i + 1].x - points[i].x) * local,
        y: points[i].y + (points[i + 1].y - points[i].y) * local,
      };
    }
    walked += segLen;
  }
  return points[points.length - 1];
}

function VehicleIcon({ kind }: { kind: VehicleKind }) {
  if (kind === 'VAN') return <Car className="h-3.5 w-3.5" strokeWidth={2} />;
  if (kind === 'TRUCK') return <Truck className="h-3.5 w-3.5" strokeWidth={2} />;
  return <Bike className="h-3.5 w-3.5" strokeWidth={2} />;
}

export function Hero({ onOpenAction }: HeroProps) {
  const [orderIndex, setOrderIndex] = useState(0);
  const [stepProgress, setStepProgress] = useState(0.68);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    const timer = window.setInterval(() => {
      setOrderIndex((prev) => (prev + 1) % HERO_ORDERS.length);
    }, 4400);

    return () => window.clearInterval(timer);
  }, []);

  const order = HERO_ORDERS[orderIndex];

  useEffect(() => {
    const targetRatio =
      order.stageIndex === 0 ? 0.24 : order.stageIndex === 1 ? 0.64 : 1;
    setStepProgress(order.stageIndex === 0 ? 0.08 : 0.35);
    const frame = window.setTimeout(() => {
      setStepProgress(targetRatio);
    }, 180);
    return () => window.clearTimeout(frame);
  }, [orderIndex, order.stageIndex]);

  const marker = getMarkerPosition(order.points, stepProgress);
  const start = order.points[0];
  const end = order.points[order.points.length - 1];
  const svgPath = pointsToSvgPath(order.points);

  return (
    <section id="top" className="bg-white px-3 pb-6 pt-2 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="flex flex-col justify-between rounded-2xl border border-[#ECEEF2] bg-[#F7F8FA] p-6 sm:p-10 lg:col-span-7 lg:min-h-[540px] lg:p-12">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#4B5563]">
              Dispatch hubs in Lagos, Abuja &amp; Port Harcourt
            </p>

            <h1 className="mt-5 text-[36px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0B0F19] sm:text-5xl lg:text-[58px]">
              Move anything across town,{' '}
              <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.015em] text-[#0B0F19]">
                without the guesswork.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#4B5563] sm:text-base lg:text-[17px]">
              Book bikes, vans, and trucks with upfront rider offers, direct gate chat, and
              4-digit PIN handover across Nigeria&apos;s major commercial corridors.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onOpenAction('send')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0B0F19] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937]"
              >
                Send a package
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>
              <a
                href="#walkthrough"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#D1D5DB] bg-white px-6 py-3 text-sm font-semibold text-[#0B0F19] transition-colors hover:border-[#0B0F19]"
              >
                See how it works
              </a>
            </div>
          </div>

          <div className="mt-10 space-y-4 border-t border-[#E5E7EB] pt-6">
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#4B5563] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#059669]" strokeWidth={2.5} />
                Upfront Naira quotes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#059669]" strokeWidth={2.5} />
                Verified PIN handover
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#059669]" strokeWidth={2.5} />
                Bike, Van &amp; Truck
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#D1FAE5] bg-[#ECFDF5] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#047857]">
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
                Tier 2 NIN Checked
              </span>
              <span className="text-xs text-[#64748B]">
                Every rider &amp; vehicle reviewed before going online
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F3F5F8] lg:col-span-5">
          <div className="flex items-center justify-between bg-[#0B0F19] px-4 py-3 text-white sm:px-5">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#CBD5E1]">
              Senddly Dispatch Board
            </span>
            <span className="rounded-sm bg-[#064E3B] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6EE7B7]">
              {order.stageLabel}
            </span>
          </div>

          <div className="relative flex-1 bg-[#F8FAFC] p-3 sm:p-4">
            <div className="relative aspect-[44/25] w-full overflow-hidden rounded-lg border border-[#E2E8F0] bg-white">
              <svg
                viewBox="0 0 440 250"
                className="h-full w-full"
                aria-label="Animated dispatch corridor map"
              >
                <defs>
                  <pattern
                    id="senddlyGrid"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="#EEF2F6"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="440" height="250" fill="url(#senddlyGrid)" />

                <path
                  d="M 0 124 L 440 124 M 220 0 L 220 250 M 0 66 L 440 66 M 0 184 L 440 184 M 112 0 L 112 250 M 328 0 L 328 250"
                  stroke="#E2E8F0"
                  strokeWidth="3"
                  fill="none"
                />

                <rect x="26" y="20" width="66" height="32" rx="4" fill="#F1F5F9" />
                <rect x="128" y="80" width="76" height="30" rx="4" fill="#F1F5F9" />
                <rect x="244" y="138" width="68" height="32" rx="4" fill="#F1F5F9" />
                <rect x="346" y="198" width="72" height="32" rx="4" fill="#F1F5F9" />

                <path
                  d={svgPath}
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="4"
                  strokeDasharray="6 6"
                  strokeLinecap="square"
                  strokeLinejoin="round"
                />
                <path
                  d={svgPath}
                  fill="none"
                  stroke="#059669"
                  strokeWidth="4"
                  pathLength={100}
                  strokeDasharray="100"
                  strokeDashoffset={100 - Math.round(stepProgress * 100)}
                  strokeLinecap="square"
                  strokeLinejoin="round"
                  style={{ transition: 'stroke-dashoffset 700ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                />

                <rect
                  x={start.x - 10}
                  y={start.y - 10}
                  width="20"
                  height="20"
                  rx="3"
                  fill="#0B0F19"
                />
                <text
                  x={start.x}
                  y={start.y + 4}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  P
                </text>

                <rect
                  x={end.x - 10}
                  y={end.y - 10}
                  width="20"
                  height="20"
                  rx="3"
                  fill="#059669"
                />
                <text
                  x={end.x}
                  y={end.y + 4}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  D
                </text>

                <text
                  x={start.x}
                  y={start.y > 160 ? start.y + 24 : start.y - 16}
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {order.pickupLabel}
                </text>
                <text
                  x={end.x}
                  y={end.y > 160 ? end.y + 24 : end.y - 16}
                  textAnchor="middle"
                  fill="#047857"
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {order.dropoffLabel}
                </text>
              </svg>

              <div
                className="pointer-events-none absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md border-2 border-white bg-[#0B0F19] text-white"
                style={{
                  left: `${(marker.x / 440) * 100}%`,
                  top: `${(marker.y / 250) * 100}%`,
                  transition: 'left 700ms cubic-bezier(0.22, 1, 0.36, 1), top 700ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <VehicleIcon kind={order.vehicle} />
              </div>

              <div className="absolute left-2.5 top-2.5 rounded-sm border border-[#E2E8F0] bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0B0F19]">
                {order.cityCode} / {order.distanceKm}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-4 gap-1.5" role="tablist" aria-label="Sample live routes">
              {HERO_ORDERS.map((item, idx) => {
                const active = idx === orderIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setOrderIndex(idx)}
                    className={`rounded-md border px-2 py-1.5 font-mono text-[10px] font-semibold uppercase transition-colors ${
                      active
                        ? 'border-[#0B0F19] bg-[#0B0F19] text-white'
                        : 'border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#94A3B8] hover:text-[#0B0F19]'
                    }`}
                  >
                    {item.cityCode} #{idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={order.id}
            className="animate-panel-enter border-t border-[#E5E7EB] bg-white p-4 sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-mono text-xs font-semibold text-[#0B0F19]">
                    #{order.reference}
                  </p>
                  <span className="rounded-sm border border-[#E5E7EB] bg-[#F8F9FA] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#4B5563]">
                    {order.vehicle}
                  </span>
                </div>
                <p className="mt-1 truncate text-xs text-[#4B5563]">
                  {order.item} -&gt; {order.destination}
                </p>
              </div>
              <p className="shrink-0 tabular-nums text-sm font-bold text-[#0B0F19]">
                &#8358;{order.fareNaira.toLocaleString('en-NG')}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {['Assigned', 'Picked up', 'PIN verified'].map((label, idx) => {
                const done = idx <= order.stageIndex;
                return (
                  <div key={label}>
                    <div
                      className={`h-1.5 w-full rounded-sm transition-colors duration-300 ${
                        done ? 'bg-[#059669]' : 'bg-[#E5E7EB]'
                      }`}
                    />
                    <p
                      className={`mt-1.5 text-[11px] font-semibold ${
                        done ? 'text-[#0B0F19]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
