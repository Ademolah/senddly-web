import { useRef, useState } from 'react';
import { ArrowRight, Bike } from 'lucide-react';
import { CITY_HUBS, type ActionMode } from '../data/siteContent';

interface CityHubsSectionProps {
  onOpenAction: (mode: ActionMode) => void;
}

function HubBayArtwork({ isFleet }: { isFleet: boolean }) {
  return (
    <svg
      viewBox="0 0 220 120"
      className="h-24 w-full sm:h-28"
      aria-hidden="true"
    >
      <line x1="12" y1="20" x2="12" y2="112" stroke="#334155" strokeWidth="4" />
      <line x1="208" y1="20" x2="208" y2="112" stroke="#334155" strokeWidth="4" />
      <line
        x1="12"
        y1="48"
        x2="208"
        y2="48"
        stroke={isFleet ? '#059669' : '#334155'}
        strokeWidth="3"
      />
      <line x1="12" y1="80" x2="208" y2="80" stroke="#334155" strokeWidth="3" />
      <line x1="12" y1="110" x2="208" y2="110" stroke="#334155" strokeWidth="3" />

      <g className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-[3px] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <rect x="26" y="24" width="44" height="22" rx="2" fill="#475569" />
        <rect
          x="78"
          y="22"
          width="54"
          height="24"
          rx="2"
          fill="none"
          stroke={isFleet ? '#10B981' : '#64748B'}
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <rect x="140" y="26" width="52" height="20" rx="2" fill="#334155" />
      </g>

      <g className="transition-transform duration-300 delay-[40ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-[2px] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <rect x="24" y="54" width="38" height="24" rx="2" fill="#334155" />
        <rect x="70" y="52" width="60" height="26" rx="2" fill="#64748B" />
        <rect x="138" y="56" width="56" height="22" rx="2" fill="#475569" />
      </g>

      <rect x="28" y="84" width="54" height="24" rx="2" fill="#475569" />
      <rect x="90" y="86" width="48" height="22" rx="2" fill="#334155" />
      <rect
        x="146"
        y="82"
        width="46"
        height="26"
        rx="2"
        fill={isFleet ? '#065F46' : '#64748B'}
      />
    </svg>
  );
}

export function CityHubsSection({ onOpenAction }: CityHubsSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeHubIdx, setActiveHubIdx] = useState(0);

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const cards = Array.from(
      container.querySelectorAll<HTMLElement>('[data-hub-card]')
    );
    if (cards.length === 0) return;

    const padLeft = Number.parseFloat(window.getComputedStyle(container).paddingLeft) || 0;
    const targetX = container.getBoundingClientRect().left + padLeft;

    let closestIdx = 0;
    let minDiff = Number.POSITIVE_INFINITY;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.getBoundingClientRect().left - targetX);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setActiveHubIdx(closestIdx);
  };

  const jumpToHub = (idx: number) => {
    setActiveHubIdx(idx);
    const container = scrollContainerRef.current;
    if (!container) return;
    const cards = container.querySelectorAll<HTMLElement>('[data-hub-card]');
    const targetCard = cards[idx];
    if (!targetCard) return;

    const padLeft = Number.parseFloat(window.getComputedStyle(container).paddingLeft) || 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    container.scrollTo({
      left: Math.max(0, targetCard.offsetLeft - padLeft),
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="cities"
      className="bg-[#0B0F19] px-4 py-14 text-white sm:px-6 sm:py-16 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-md border border-[#1E293B] bg-[#111827] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6EE7B7]">
            <Bike className="h-3.5 w-3.5" strokeWidth={2} />
            Active dispatch network
          </div>

          <h2 className="mt-5 text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl lg:text-[48px]">
            Where are you sending{' '}
            <span className="font-serif text-[1.12em] font-normal italic">
              across Nigeria today?
            </span>
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#94A3B8] sm:mt-4 sm:text-base">
            Dispatch bikes, vans, and trucks across our active launch hubs, or register your
            fleet for centralized operations.
          </p>
        </div>

        <div
          className="mt-7 grid grid-cols-4 gap-1.5 lg:hidden"
          role="tablist"
          aria-label="Jump to dispatch hub"
        >
          {CITY_HUBS.map((hub, idx) => {
            const active = idx === activeHubIdx;
            const isFleet = hub.bayTone === 'fleet';
            return (
              <button
                key={hub.code}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => jumpToHub(idx)}
                className={`min-h-[40px] rounded-md border font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                  active
                    ? isFleet
                      ? 'border-[#059669] bg-[#064E3B] text-[#6EE7B7]'
                      : 'border-white bg-white text-[#0B0F19]'
                    : 'border-[#1F2937] bg-[#111827] text-[#94A3B8]'
                }`}
              >
                {hub.code}
              </button>
            );
          })}
        </div>

        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="no-scrollbar relative -mx-4 mt-2 flex snap-x snap-mandatory scroll-pl-4 gap-3.5 overflow-x-auto px-4 pb-3 pt-4 sm:-mx-6 sm:scroll-pl-6 sm:gap-4 sm:px-6 lg:mx-0 lg:mt-12 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-0 lg:py-0"
        >
          {CITY_HUBS.map((hub) => {
            const isFleet = hub.bayTone === 'fleet';
            return (
              <article
                key={hub.code}
                data-hub-card
                className={`group flex w-[84vw] max-w-[310px] shrink-0 snap-start flex-col rounded-xl border border-[#1F2937] bg-[#0F1623] p-4 transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform hover:-translate-y-2.5 hover:bg-[#131C2D] focus-within:-translate-y-2.5 active:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-within:translate-y-0 sm:w-[46vw] sm:max-w-none sm:p-5 lg:w-auto lg:hover:-translate-y-3 ${
                  isFleet
                    ? 'hover:border-[#10B981] focus-within:border-[#10B981]'
                    : 'hover:border-[#475569] focus-within:border-[#475569]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.1em] ${
                      isFleet
                        ? 'border-[#065F46] bg-[#064E3B] text-[#6EE7B7]'
                        : 'border-[#334155] bg-[#1E293B] text-[#E2E8F0]'
                    }`}
                  >
                    {hub.code}
                  </span>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#94A3B8]">
                    {isFleet ? 'Business' : 'Active'}
                  </span>
                </div>

                <div className="my-4 sm:my-5">
                  <HubBayArtwork isFleet={isFleet} />
                </div>

                <div className="flex flex-1 flex-col">
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-white sm:text-xl">
                    {hub.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium leading-snug text-[#CBD5E1]">
                    {hub.subtitle}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                    {hub.corridors}
                  </p>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => onOpenAction(hub.mode)}
                      className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                        isFleet
                          ? 'bg-[#059669] text-white hover:bg-[#047857]'
                          : 'bg-white text-[#0B0F19] hover:bg-[#E2E8F0]'
                      }`}
                    >
                      {hub.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-1 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8] lg:hidden">
          Swipe or tap a hub code above
        </p>
      </div>
    </section>
  );
}
