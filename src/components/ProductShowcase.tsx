import { useState } from 'react';
import {
  Bike,
  CheckCheck,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  INITIAL_CHAT_MESSAGES,
  QUICK_REPLIES,
  SAMPLE_SHIPMENTS,
  type ChatMessage,
  type ShipmentStatus,
} from '../data/siteContent';

type ShipmentTab = 'ALL' | ShipmentStatus;

export function ProductShowcase() {
  const [shipmentTab, setShipmentTab] = useState<ShipmentTab>('ALL');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);

  const visibleShipments =
    shipmentTab === 'ALL'
      ? SAMPLE_SHIPMENTS
      : SAMPLE_SHIPMENTS.filter((item) => item.status === shipmentTab);

  const handleQuickReply = (reply: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `sender-${Date.now()}`,
        sender: 'sender',
        text: reply,
        timestamp: 'Now',
        read: true,
      },
    ]);
  };

  const hasAddedMessages = messages.length > INITIAL_CHAT_MESSAGES.length;

  return (
    <section id="product" className="border-b border-[#E5E7EB] bg-[#F8F9FA]">
      <div className="mx-auto max-w-6xl space-y-20 px-5 py-16 sm:px-8 lg:space-y-24 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
              Shipment ledger
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0B0F19]">
              Every fare, distance, and reference in one clean view.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Review active, delivered, and cancelled trips in seconds. Every dispatch carries
              a structured order ID, upfront Naira fare, recipient phone record, and distance
              summary.
            </p>
            <p className="mt-4 text-xs text-[#64748B]">
              Try filtering the preview ledger using the tabs below.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
              <div className="flex items-center justify-between border-b border-[#ECEEF2] px-5 py-4 sm:px-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                    Lagos dispatch
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-[#0B0F19]">
                    Shipments ({SAMPLE_SHIPMENTS.length})
                  </p>
                </div>
                <span className="tabular-nums text-xs font-medium text-[#64748B]">
                  Sample view
                </span>
              </div>

              <div
                className="flex gap-6 border-b border-[#ECEEF2] px-5 sm:px-6"
                role="tablist"
                aria-label="Filter sample shipments"
              >
                {([
                  { key: 'ALL', label: 'All' },
                  { key: 'DELIVERED', label: 'Delivered' },
                  { key: 'CANCELLED', label: 'Cancelled' },
                ] as const).map((tab) => {
                  const active = shipmentTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setShipmentTab(tab.key)}
                      className={`border-b-2 py-3 text-sm font-semibold transition-colors ${
                        active
                          ? 'border-[#0B0F19] text-[#0B0F19]'
                          : 'border-transparent text-[#64748B] hover:text-[#111827]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="divide-y divide-[#ECEEF2]">
                {visibleShipments.map((item) => {
                  const isCancelled = item.status === 'CANCELLED';
                  return (
                    <div
                      key={item.id}
                      className="flex items-start gap-3.5 px-5 py-4 sm:gap-4 sm:px-6"
                    >
                      <div
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border ${
                          isCancelled
                            ? 'border-[#E5E7EB] bg-[#F8F9FA] text-[#94A3B8]'
                            : 'border-[#D1FAE5] bg-[#ECFDF5] text-[#059669]'
                        }`}
                      >
                        <Bike className="h-4 w-4" strokeWidth={1.85} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <div className="flex flex-wrap items-baseline gap-2.5">
                            <span className="text-sm font-bold text-[#0B0F19]">
                              {item.recipient}
                            </span>
                            <span
                              className={`text-[10px] font-semibold uppercase tracking-[0.1em] ${
                                isCancelled ? 'text-[#64748B]' : 'text-[#047857]'
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>
                          <span
                            className={`tabular-nums text-sm font-bold ${
                              isCancelled
                                ? 'text-[#94A3B8] line-through'
                                : 'text-[#0B0F19]'
                            }`}
                          >
                            &#8358;{item.fareNaira.toLocaleString('en-NG')}
                          </span>
                        </div>

                        <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                          <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <Phone className="h-3 w-3 text-[#059669]" strokeWidth={2} />
                            {item.phone}
                          </span>
                          <span className="tabular-nums">
                            {item.timeAgo} | {item.reference}
                          </span>
                        </div>

                        <p className="mt-1 truncate text-xs text-[#4B5563]">
                          {item.address} | Bike | {item.distanceKm}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
              <div className="flex items-center justify-between border-b border-[#ECEEF2] px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#0B0F19] text-xs font-bold tracking-wide text-white">
                    JM
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0B0F19]">John</p>
                    <p className="tabular-nums text-[11px] font-medium text-[#64748B]">
                      RYD-566404
                    </p>
                  </div>
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E7EB] text-[#059669]">
                  <Phone className="h-4 w-4" strokeWidth={1.85} />
                </span>
              </div>

              <div className="space-y-3 bg-white px-5 py-5">
                <div className="text-center">
                  <span className="text-[11px] font-medium text-[#64748B]">Today</span>
                </div>

                {messages.map((msg) => {
                  if (msg.sender === 'system') {
                    return (
                      <div key={msg.id} className="flex justify-center">
                        <p className="max-w-sm rounded-md bg-[#F3F4F6] px-3 py-1.5 text-center text-[11px] font-medium text-[#4B5563]">
                          {msg.text}
                        </p>
                      </div>
                    );
                  }

                  if (msg.sender === 'rider') {
                    return (
                      <div key={msg.id} className="flex flex-col items-start">
                        <div className="rounded-md bg-[#F3F4F6] px-3.5 py-2 text-sm text-[#0B0F19]">
                          {msg.text}
                        </div>
                        {msg.timestamp && (
                          <span className="mt-1 tabular-nums text-[10px] text-[#64748B]">
                            {msg.timestamp}
                          </span>
                        )}
                      </div>
                    );
                  }

                  return (
                    <div key={msg.id} className="flex flex-col items-end">
                      <div className="rounded-md bg-[#0B0F19] px-3.5 py-2 text-sm text-white">
                        {msg.text}
                      </div>
                      <span className="mt-1 inline-flex items-center gap-1 tabular-nums text-[10px] text-[#64748B]">
                        {msg.timestamp}
                        {msg.read && (
                          <CheckCheck className="h-3 w-3 text-[#059669]" strokeWidth={2} />
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-[#ECEEF2] bg-[#F8F9FA] px-5 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
                  <div className="flex flex-wrap gap-2">
                    {QUICK_REPLIES.map((reply) => (
                      <button
                        key={reply}
                        type="button"
                        onClick={() => handleQuickReply(reply)}
                        className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#111827] transition-colors hover:border-[#0B0F19]"
                      >
                        {reply}
                      </button>
                    ))}
                  </div>
                  {hasAddedMessages && (
                    <button
                      type="button"
                      onClick={() => setMessages(INITIAL_CHAT_MESSAGES)}
                      className="text-[11px] font-semibold text-[#64748B] underline-offset-2 hover:text-[#0B0F19] hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#94A3B8]">
                  <span>Message...</span>
                  <Send className="h-3.5 w-3.5 text-[#64748B]" strokeWidth={1.85} />
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6 lg:pl-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
              In-app dispatch chat
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0B0F19]">
              Coordinate estate gates and pickups without switching apps.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Each delivery opens a dedicated thread tied directly to the trip reference,
              complete with status event logs, one-tap gate replies, and direct voice calling
              when timing matters.
            </p>
            <p className="mt-4 text-xs text-[#64748B]">
              Click any quick reply inside the preview to test the thread flow.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 border-t border-[#E5E7EB] pt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
              Verified custody
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0B0F19]">
              Deliveries close only after the recipient confirms the PIN.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Stop disputing dropped parcels. Every Senddly handover generates a unique
              4-digit code shared with the recipient so proof of delivery stays auditable from
              pickup to gate.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#ECEEF2] pb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                  Handover confirmation
                </span>
                <span className="tabular-nums text-xs font-semibold text-[#0B0F19]">
                  RYD-807048
                </span>
              </div>

              <div className="mt-6 grid grid-cols-4 gap-3">
                {['4', '8', '2', '9'].map((digit, index) => (
                  <div
                    key={index}
                    className="flex h-16 items-center justify-center rounded-md border border-[#0B0F19] bg-[#F8F9FA] tabular-nums text-2xl font-bold text-[#0B0F19]"
                  >
                    {digit}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3 rounded-md border border-[#D1FAE5] bg-[#ECFDF5] px-4 py-3 text-sm font-medium text-[#047857]">
                <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={2} />
                <span>Recipient PIN verified -- trip marked delivered</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
