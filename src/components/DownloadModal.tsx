import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import type { ActionMode } from '../data/siteContent';

interface DownloadModalProps {
  open: boolean;
  initialMode: ActionMode;
  onClose: () => void;
}

const MODE_LABELS: Record<ActionMode, { title: string; copy: string }> = {
  send: {
    title: 'Get Senddly early access',
    copy: 'Enter your email for the direct Android preview APK and iOS App Store launch link.',
  },
  deliver: {
    title: 'Apply as a Senddly rider',
    copy: 'Leave your email and we will send onboarding steps and KYC document requirements.',
  },
  fleet: {
    title: 'Register a commercial fleet',
    copy: 'Share your contact email to onboard multiple bikes, vans, trucks, and drivers.',
  },
};

export function DownloadModal({ open, initialMode, onClose }: DownloadModalProps) {
  const [role, setRole] = useState<ActionMode>(initialMode);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setRole(initialMode);
    setError('');
    setSubmitted(false);
  }, [initialMode, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const content = MODE_LABELS[role];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@') || !cleaned.includes('.')) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    // Connect to POST https://rydenaija-server.onrender.com/api/v1/waitlist once enabled.
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F19]/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="senddly-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg border border-[#E5E7EB] bg-white p-6 sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Senddly access
            </p>
            <h2
              id="senddly-modal-title"
              className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-[#0B0F19]"
            >
              {content.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E7EB] text-[#4B5563] hover:text-[#0B0F19]"
            aria-label="Close dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">{content.copy}</p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="modal-role"
                className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#4B5563]"
              >
                Account type
              </label>
              <select
                id="modal-role"
                value={role}
                onChange={(event) => setRole(event.target.value as ActionMode)}
                className="mt-1.5 w-full rounded-md border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#0B0F19] focus:border-[#0B0F19] focus:outline-none"
              >
                <option value="send">Sender (personal or online orders)</option>
                <option value="deliver">Rider (bike, van, or truck)</option>
                <option value="fleet">Fleet operator (multiple vehicles)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="modal-email"
                className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#4B5563]"
              >
                Email address
              </label>
              <input
                id="modal-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@domain.com"
                className="mt-1.5 w-full rounded-md border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] focus:border-[#0B0F19] focus:outline-none"
              />
              {error && <p className="mt-1.5 text-xs font-medium text-[#B91C1C]">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-[#0B0F19] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937]"
            >
              Request invite
            </button>
          </form>
        ) : (
          <div className="mt-6 rounded-md border border-[#D1FAE5] bg-[#ECFDF5] p-4">
            <div className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" strokeWidth={2.25} />
              <div>
                <p className="text-sm font-semibold text-[#047857]">Request recorded</p>
                <p className="mt-1 text-xs leading-relaxed text-[#065F46]">
                  Preview submission saved for <span className="font-semibold">{email}</span>.
                  Hook this form to your live backend endpoint before launch.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 w-full rounded-md border border-[#A7F3D0] bg-white px-4 py-2 text-xs font-semibold text-[#047857]"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
