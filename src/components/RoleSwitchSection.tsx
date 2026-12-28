import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ROLE_TRACKS, type ActionMode } from '../data/siteContent';

interface RoleSwitchSectionProps {
  onOpenAction: (mode: ActionMode) => void;
}

export function RoleSwitchSection({ onOpenAction }: RoleSwitchSectionProps) {
  const [activeId, setActiveId] = useState<ActionMode>('send');
  const current = ROLE_TRACKS.find((track) => track.id === activeId) ?? ROLE_TRACKS[0];

  return (
    <section id="roles" className="border-b border-[#E5E7EB] bg-[#F8F9FA]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
            How Senddly works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0B0F19] sm:text-4xl">
            Built for senders, riders, and fleet operators.
          </h2>
        </div>

        <div
          className="mt-10 flex gap-6 overflow-x-auto border-b border-[#E5E7EB] sm:gap-10"
          role="tablist"
          aria-label="Senddly user roles"
        >
          {ROLE_TRACKS.map((track) => {
            const isActive = track.id === activeId;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(track.id)}
                className={`shrink-0 border-b-2 pb-3.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'border-[#0B0F19] text-[#0B0F19]'
                    : 'border-transparent text-[#64748B] hover:text-[#111827]'
                }`}
              >
                {track.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#047857]">
              {current.kicker}
            </p>
            <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-[#0B0F19]">
              {current.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              {current.summary}
            </p>

            <ul className="mt-6 space-y-3 border-t border-[#E5E7EB] pt-6">
              {current.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#111827]">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                    strokeWidth={2.25}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onOpenAction(current.id)}
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#0B0F19] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937]"
            >
              {current.ctaLabel}
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E5E7EB] rounded-lg border border-[#E5E7EB] bg-white">
              {current.steps.map((step) => (
                <div
                  key={step.number}
                  className="grid grid-cols-1 gap-2 p-6 sm:grid-cols-12 sm:gap-4 sm:p-7"
                >
                  <span className="tabular-nums text-xs font-bold tracking-[0.08em] text-[#64748B] sm:col-span-2 sm:pt-1">
                    {step.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h4 className="text-base font-bold text-[#0B0F19]">{step.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
