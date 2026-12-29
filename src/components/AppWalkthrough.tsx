import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bike,
  Car,
  Check,
  CheckCheck,
  Lock,
  Phone,
  Send,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import {
  INITIAL_CHAT_MESSAGES,
  QUICK_REPLIES,
  RIDER_OFFERS,
  SAMPLE_SHIPMENTS,
  WALKTHROUGH_STEPS,
  type ActionMode,
  type ChatMessage,
} from '../data/siteContent';

interface AppWalkthroughProps {
  onOpenAction: (mode: ActionMode) => void;
}

export function AppWalkthrough({ onOpenAction }: AppWalkthroughProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [selectedBidId, setSelectedBidId] = useState('b1');

  useEffect(() => {
    if (paused) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % WALKTHROUGH_STEPS.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, [paused]);

  const activeStep = WALKTHROUGH_STEPS[stepIdx];

  const handleQuickReply = (reply: string) => {
    setPaused(true);
    setMessages((prev) => [
      ...prev,
      {
        id: `sender-${Date.now()}`,
        sender: 'sender',
        text: reply,
        time: 'Now',
        read: true,
      },
    ]);
  };

  return (
    <section
      id="walkthrough"
      className="bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#64748B]">
            How it works
          </p>
          <h2 className="mt-3 text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0B0F19] sm:text-4xl lg:text-[46px]">
            You book the trip.{' '}
            <span className="block font-serif text-[1.12em] font-normal italic">
              We handle everything to the doorstep.
            </span>
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Inside the Senddly mobile app, every delivery moves cleanly from vehicle selection
            and upfront bids to gate chat and PIN-verified drop-off.
          </p>

          <div className="mt-6 grid grid-cols-4 gap-1.5 lg:hidden" role="tablist" aria-label="App tour steps">
            {WALKTHROUGH_STEPS.map((step, idx) => {
              const active = idx === stepIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setPaused(true);
                    setStepIdx(idx);
                  }}
                  className={`rounded-md border px-2 py-2.5 text-center transition-colors ${
                    active
                      ? 'border-[#0B0F19] bg-[#0B0F19] text-white'
                      : 'border-[#E5E7EB] bg-[#F8F9FA] text-[#4B5563]'
                  }`}
                >
                  <span className="block font-mono text-[10px] font-semibold">
                    {step.number}
                  </span>
                  <span className="mt-0.5 block text-[11px] font-semibold">
                    {step.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-4 lg:hidden">
            <p className="text-sm font-bold text-[#0B0F19]">{activeStep.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{activeStep.detail}</p>
          </div>

          <div className="mt-8 hidden space-y-2 lg:block">
            {WALKTHROUGH_STEPS.map((step, idx) => {
              const active = idx === stepIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    setStepIdx(idx);
                  }}
                  className={`flex w-full items-start gap-4 rounded-xl border px-5 py-4 text-left transition-all ${
                    active
                      ? 'border-[#0B0F19] bg-white'
                      : 'border-transparent bg-transparent hover:border-[#E5E7EB] hover:bg-[#F8F9FA]'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                      active
                        ? 'bg-[#0B0F19] text-white'
                        : 'bg-[#F3F4F6] text-[#64748B]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <div>
                    <p
                      className={`text-base font-bold ${
                        active ? 'text-[#0B0F19]' : 'text-[#4B5563]'
                      }`}
                    >
                      {step.title}
                    </p>
                    {active && (
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                        {step.detail}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-7 hidden flex-wrap gap-3 lg:flex">
            <button
              type="button"
              onClick={() => onOpenAction('send')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B0F19] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937]"
            >
              Get early access
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => onOpenAction('fleet')}
              className="inline-flex items-center rounded-lg border border-[#D1D5DB] bg-white px-5 py-3 text-sm font-semibold text-[#0B0F19] transition-colors hover:border-[#0B0F19]"
            >
              Talk to operations
            </button>
          </div>
        </div>

        <div className="relative flex flex-col items-center lg:col-span-6">
          <div className="hidden rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 lg:absolute lg:left-0 lg:top-16 lg:z-10 lg:block">
            <p className="font-mono text-xs font-bold text-[#0B0F19]">LOS / ABV / PHC</p>
            <p className="text-[11px] text-[#64748B]">3 active launch hubs</p>
          </div>

          <div className="hidden rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 lg:absolute lg:bottom-16 lg:right-0 lg:z-10 lg:block">
            <p className="font-mono text-xs font-bold text-[#047857]">4-digit PIN</p>
            <p className="text-[11px] text-[#64748B]">Verified custody proof</p>
          </div>

          <div className="w-full max-w-[320px] rounded-[28px] border-[6px] border-[#0B0F19] bg-white p-1.5 sm:max-w-[340px]">
            <div className="flex items-center justify-between px-4 pb-2 pt-1.5">
              <span className="font-mono text-[10px] font-semibold text-[#0B0F19]">14:50</span>
              <span className="h-3.5 w-16 rounded-md bg-[#0B0F19]" aria-hidden="true" />
              <span className="font-mono text-[10px] font-semibold text-[#0B0F19]">5G</span>
            </div>

            <div className="flex items-center justify-between border-b border-[#ECEEF2] px-4 pb-2.5">
              <span className="text-xs font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                Senddly<span className="text-[#059669]">.</span>
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase text-[#64748B]">
                Step {stepIdx + 1} of 4
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1 px-4 pt-2.5">
              {WALKTHROUGH_STEPS.map((s, idx) => (
                <div
                  key={s.id}
                  className={`h-1 rounded-sm transition-colors ${
                    idx <= stepIdx ? 'bg-[#0B0F19]' : 'bg-[#E5E7EB]'
                  }`}
                />
              ))}
            </div>

            <div className="min-h-[385px] p-4">
              {activeStep.id === 'book' && (
                <div key="book" className="animate-panel-enter">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                    Lagos dispatch
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#0B0F19]">Adeyemi</p>

                  <h3 className="mt-3 text-xl font-extrabold leading-tight tracking-[-0.025em] text-[#0B0F19]">
                    Where are we sending today?
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#64748B]">
                    Upfront rider offers. Verified PIN handover. Live tracking to the
                    doorstep.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setStepIdx(1);
                    }}
                    className="mt-4 flex w-full items-center justify-between rounded-lg bg-[#0B0F19] px-4 py-3 text-xs font-semibold text-white"
                  >
                    <span>Send a package</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                    Vehicle size
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {[
                      { label: 'Bike', sub: 'Parcels', icon: Bike },
                      { label: 'Van', sub: 'Boxes', icon: Car },
                      { label: 'Truck', sub: 'Bulk', icon: Truck },
                    ].map((veh) => {
                      const Icon = veh.icon;
                      return (
                        <div
                          key={veh.label}
                          className="rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-2.5"
                        >
                          <Icon className="h-4 w-4 text-[#0B0F19]" strokeWidth={1.85} />
                          <p className="mt-2 text-xs font-bold text-[#0B0F19]">{veh.label}</p>
                          <p className="text-[10px] text-[#64748B]">{veh.sub}</p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 divide-y divide-[#ECEEF2] rounded-lg border border-[#E5E7EB]">
                    {SAMPLE_SHIPMENTS.map((item) => (
                      <div key={item.id} className="flex items-center justify-between px-3 py-2.5">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-[#0B0F19]">
                            {item.recipient}
                          </p>
                          <p className="truncate text-[10px] text-[#64748B]">
                            {item.reference} / {item.distanceKm}
                          </p>
                        </div>
                        <span className="shrink-0 tabular-nums text-xs font-bold text-[#0B0F19]">
                          &#8358;{item.fareNaira.toLocaleString('en-NG')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeStep.id === 'offers' && (
                <div key="offers" className="animate-panel-enter">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                    Upfront offers
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                    Select a vetted rider
                  </h3>
                  <p className="mt-1 text-[11px] text-[#64748B]">
                    Lekki Phase 1 -&gt; Victoria Island (12.5 km)
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {RIDER_OFFERS.map((bid) => {
                      const selected = bid.id === selectedBidId;
                      return (
                        <button
                          key={bid.id}
                          type="button"
                          onClick={() => {
                            setPaused(true);
                            setSelectedBidId(bid.id);
                          }}
                          className={`w-full rounded-lg border p-3 text-left transition-colors ${
                            selected
                              ? 'border-[#0B0F19] bg-[#F8F9FA]'
                              : 'border-[#E5E7EB] bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0B0F19] text-[11px] font-bold text-white">
                                {bid.initials}
                              </span>
                              <div>
                                <p className="text-xs font-bold text-[#0B0F19]">
                                  {bid.name}
                                </p>
                                <p className="text-[10px] text-[#64748B]">{bid.vehicle}</p>
                              </div>
                            </div>
                            <span className="tabular-nums text-sm font-extrabold text-[#0B0F19]">
                              &#8358;{bid.fareNaira.toLocaleString('en-NG')}
                            </span>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between text-[10px] font-medium text-[#4B5563]">
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3 w-3 text-[#059669]" strokeWidth={2.2} />
                              {bid.rating} / {bid.trips}
                            </span>
                            <span>{bid.eta}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setStepIdx(2);
                    }}
                    className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0B0F19] px-4 py-3 text-xs font-semibold text-white"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Accept selected offer
                  </button>
                </div>
              )}

              {activeStep.id === 'chat' && (
                <div key="chat" className="animate-panel-enter flex h-full flex-col">
                  <div className="flex items-center justify-between border-b border-[#ECEEF2] pb-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0B0F19] text-[11px] font-bold text-white">
                        JM
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#0B0F19]">John</p>
                        <p className="font-mono text-[10px] text-[#64748B]">RYD-566404</p>
                      </div>
                    </div>
                    <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E5E7EB] text-[#059669]">
                      <Phone className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                  </div>

                  <div className="mt-3 flex-1 space-y-2 overflow-y-auto">
                    {messages.map((msg) => {
                      if (msg.sender === 'system') {
                        return (
                          <p
                            key={msg.id}
                            className="rounded-md bg-[#F3F4F6] px-2.5 py-1.5 text-center text-[10px] font-medium text-[#4B5563]"
                          >
                            {msg.text}
                          </p>
                        );
                      }
                      if (msg.sender === 'rider') {
                        return (
                          <div key={msg.id} className="flex flex-col items-start">
                            <span className="rounded-md bg-[#F3F4F6] px-3 py-1.5 text-xs text-[#0B0F19]">
                              {msg.text}
                            </span>
                            <span className="mt-0.5 text-[9px] text-[#94A3B8]">{msg.time}</span>
                          </div>
                        );
                      }
                      return (
                        <div key={msg.id} className="flex flex-col items-end">
                          <span className="rounded-md bg-[#0B0F19] px-3 py-1.5 text-xs text-white">
                            {msg.text}
                          </span>
                          <span className="mt-0.5 inline-flex items-center gap-1 text-[9px] text-[#94A3B8]">
                            {msg.time}
                            {msg.read && <CheckCheck className="h-2.5 w-2.5 text-[#059669]" />}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-3 border-t border-[#ECEEF2] pt-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_REPLIES.map((reply) => (
                        <button
                          key={reply}
                          type="button"
                          onClick={() => handleQuickReply(reply)}
                          className="rounded-sm border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-1 text-[10px] font-semibold text-[#0B0F19] hover:border-[#0B0F19]"
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                    <div className="mt-2 flex items-center justify-between rounded-md border border-[#E5E7EB] bg-white px-2.5 py-2 text-[11px] text-[#94A3B8]">
                      <span>Message...</span>
                      <Send className="h-3 w-3 text-[#64748B]" />
                    </div>
                  </div>
                </div>
              )}

              {activeStep.id === 'pin' && (
                <div key="pin" className="animate-panel-enter flex h-full flex-col justify-between pt-4">
                  <div className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-[#D1FAE5] bg-[#ECFDF5] text-[#059669]">
                      <ShieldCheck className="h-6 w-6" strokeWidth={2} />
                    </div>
                    <h3 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                      Delivered
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Order #RYD-807048 / Lekki Phase 1
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-4 gap-2">
                    {['4', '8', '2', '9'].map((digit, i) => (
                      <div
                        key={i}
                        className="flex h-12 items-center justify-center rounded-md border border-[#0B0F19] bg-[#F8F9FA] font-mono text-lg font-bold text-[#0B0F19]"
                      >
                        {digit}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2 border-y border-[#ECEEF2] py-3 text-left">
                    <div>
                      <p className="font-mono text-[9px] uppercase text-[#94A3B8]">Handover</p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold text-[#047857]">
                        <Lock className="h-3 w-3" />
                        PIN Matched
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[9px] uppercase text-[#94A3B8]">Fare paid</p>
                      <p className="mt-0.5 tabular-nums text-xs font-bold text-[#0B0F19]">
                        &#8358;2,150
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenAction('send')}
                    className="mt-4 w-full rounded-lg bg-[#0B0F19] px-4 py-3 text-xs font-semibold text-white"
                  >
                    Get early access
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 grid w-full max-w-[340px] grid-cols-2 gap-2 lg:hidden">
            <div className="rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-2.5">
              <p className="font-mono text-xs font-bold text-[#0B0F19]">LOS / ABV / PHC</p>
              <p className="text-[11px] text-[#64748B]">3 launch hubs</p>
            </div>
            <div className="rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-2.5">
              <p className="font-mono text-xs font-bold text-[#047857]">4-digit PIN</p>
              <p className="text-[11px] text-[#64748B]">Verified handover</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
