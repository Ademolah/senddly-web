import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bike,
  ClipboardList,
  MapPin,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';
import {
  DIY_FRICTION_POINTS,
  PAIN_TAGS,
  PROCESS_STEPS,
  type ActionMode,
} from '../data/siteContent';

interface ComparisonFlowProps {
  onOpenAction: (mode: ActionMode) => void;
}

function StepIcon({ stepKey }: { stepKey: (typeof PROCESS_STEPS)[number]['key'] }) {
  if (stepKey === 'REQUEST') return <ClipboardList className="h-4 w-4" strokeWidth={2} />;
  if (stepKey === 'OFFERS') return <Bike className="h-4 w-4" strokeWidth={2} />;
  if (stepKey === 'PICKUP') return <PackageCheck className="h-4 w-4" strokeWidth={2} />;
  if (stepKey === 'TRANSIT') return <MapPin className="h-4 w-4" strokeWidth={2} />;
  return <ShieldCheck className="h-4 w-4" strokeWidth={2} />;
}

export function ComparisonFlow({ onOpenAction }: ComparisonFlowProps) {
  const [mode, setMode] = useState<'diy' | 'senddly'>('senddly');
  const [activeStep, setActiveStep] = useState(3);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (mode !== 'senddly' || paused) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, [mode, paused]);

  const currentStep = PROCESS_STEPS[activeStep];

  return (
    <section
      id="comparison"
      className="border-y border-[#E5E7EB] bg-[#F8F9FA] px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#64748B]">
            Verified dispatch, explained
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0B0F19] sm:text-4xl lg:text-[44px]">
            What is verified dispatch?{' '}
            <span className="font-serif text-[1.1em] font-normal italic">
              Everything from pickup to the gate.
            </span>
          </h2>

          <div className="mt-7 flex justify-center">
            <div
              className="grid w-full max-w-xs grid-cols-2 rounded-lg border border-[#D1D5DB] bg-white p-1 sm:w-auto sm:max-w-none"
              role="tablist"
              aria-label="Compare dispatch methods"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'diy'}
                onClick={() => setMode('diy')}
                className={`min-h-[40px] rounded-md px-4 text-xs font-semibold transition-colors sm:px-5 sm:text-sm ${
                  mode === 'diy'
                    ? 'bg-[#0B0F19] text-white'
                    : 'text-[#4B5563] hover:text-[#0B0F19]'
                }`}
              >
                Doing it yourself
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'senddly'}
                onClick={() => setMode('senddly')}
                className={`min-h-[40px] rounded-md px-4 text-xs font-semibold transition-colors sm:px-5 sm:text-sm ${
                  mode === 'senddly'
                    ? 'bg-[#0B0F19] text-white'
                    : 'text-[#4B5563] hover:text-[#0B0F19]'
                }`}
              >
                With Senddly
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white lg:col-span-6">
            <div className="flex items-center justify-between bg-[#0B0F19] px-4 py-3 text-white sm:px-5">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#CBD5E1]">
                {mode === 'senddly' ? 'Senddly Custody Flow' : 'Unverified Street Dispatch'}
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6EE7B7]">
                {mode === 'senddly' ? `STEP ${currentStep.number}/05` : 'MANUAL'}
              </span>
            </div>

            {mode === 'senddly' ? (
              <div className="p-5 sm:p-7">
                <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                  {PROCESS_STEPS.map((step, idx) => {
                    const isCompleted = idx <= activeStep;
                    const isCurrent = idx === activeStep;
                    return (
                      <button
                        key={step.key}
                        type="button"
                        onClick={() => {
                          setPaused(true);
                          setActiveStep(idx);
                        }}
                        className="group text-left"
                      >
                        <div
                          className={`flex h-11 w-full items-center justify-center rounded-md border transition-colors sm:h-12 ${
                            isCurrent
                              ? 'border-[#0B0F19] bg-[#0B0F19] text-white'
                              : isCompleted
                                ? 'border-[#059669] bg-[#ECFDF5] text-[#059669]'
                                : 'border-[#E5E7EB] bg-[#F8F9FA] text-[#94A3B8] group-hover:border-[#94A3B8]'
                          }`}
                        >
                          <StepIcon stepKey={step.key} />
                        </div>
                        <p
                          className={`mt-2 truncate text-center text-[10px] font-semibold sm:text-[11px] ${
                            isCurrent ? 'text-[#0B0F19]' : 'text-[#64748B]'
                          }`}
                        >
                          {step.shortLabel}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div
                  key={currentStep.key}
                  className="animate-panel-enter mt-6 rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#047857]">
                      Stage {currentStep.number} - {currentStep.shortLabel}
                    </span>
                    <span className="font-mono text-[10px] text-[#64748B]">
                      RYD-807048
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-[#0B0F19] sm:text-xl">
                    {currentStep.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {currentStep.detail}
                  </p>
                  <div className="mt-5 flex items-center justify-between rounded-md border border-[#D1FAE5] bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-semibold text-[#047857]">
                    <span>{currentStep.etaNote}</span>
                    <span className="font-mono text-[10px] uppercase">Logged</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="animate-panel-enter p-5 sm:p-7">
                <div className="flex items-start gap-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-4">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                  <div>
                    <p className="text-sm font-bold text-[#991B1B]">
                      Fragmented coordination
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#7F1D1D]">
                      Every pickup relies on phone calls, unverified bank transfers, and zero
                      documented handover proof.
                    </p>
                  </div>
                </div>

                <div className="mt-4 divide-y divide-[#ECEEF2] rounded-lg border border-[#E5E7EB]">
                  {DIY_FRICTION_POINTS.map((item) => (
                    <div key={item.number} className="flex items-start gap-3.5 p-4">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-[#F3F4F6] font-mono text-[10px] font-bold text-[#64748B]">
                        {item.number}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#0B0F19]">{item.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div
            className="lg:col-span-6 lg:pl-4"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <h3 className="text-2xl font-bold tracking-[-0.025em] text-[#0B0F19] sm:text-3xl">
              {mode === 'senddly'
                ? 'With Senddly, stop worrying about'
                : 'When you manage riders manually, you absorb'}
            </h3>

            <div className="mt-4 flex flex-wrap gap-2">
              {PAIN_TAGS.map((tag) => (
                <span
                  key={tag}
                  className={`rounded-sm border px-2.5 py-1 text-xs font-medium ${
                    mode === 'senddly'
                      ? 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] line-through'
                      : 'border-[#E5E7EB] bg-white text-[#111827]'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 space-y-2">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = mode === 'senddly' && idx === activeStep;
                return (
                  <button
                    key={step.key}
                    type="button"
                    onClick={() => {
                      setMode('senddly');
                      setPaused(true);
                      setActiveStep(idx);
                    }}
                    className={`flex w-full items-start gap-3.5 rounded-lg border px-4 py-3 text-left transition-colors ${
                      isActive
                        ? 'border-[#0B0F19] bg-white'
                        : 'border-transparent bg-transparent hover:border-[#E5E7EB] hover:bg-white/70'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm font-mono text-[11px] font-bold ${
                        isActive
                          ? 'bg-[#059669] text-white'
                          : 'bg-[#E5E7EB] text-[#4B5563]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-semibold ${
                          isActive ? 'text-[#0B0F19]' : 'text-[#374151]'
                        }`}
                      >
                        {step.title}
                      </p>
                      {isActive && (
                        <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                          {step.detail}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-lg border border-[#D1FAE5] bg-[#ECFDF5] px-4 py-3 text-sm font-semibold text-[#047857]">
              The result: clear fares, vetted riders, and documented doorstep delivery.
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onOpenAction('send')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0B0F19] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937]"
              >
                Book with Senddly
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => onOpenAction('deliver')}
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#D1D5DB] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B0F19] transition-colors hover:border-[#0B0F19]"
              >
                Apply as a rider
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
