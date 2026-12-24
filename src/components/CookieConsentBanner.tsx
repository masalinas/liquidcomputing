import { useEffect, useState } from 'react';

type ConsentChoice = 'accepted' | 'rejected' | null;

const STORAGE_KEY = 'lc-cookie-consent';
export const OPEN_COOKIE_CONSENT_EVENT = 'lc-open-cookie-consent';
export const COOKIE_CONSENT_CHANGE_EVENT = 'lc-cookie-consent-change';

function readStoredConsent(): ConsentChoice {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === 'accepted' || val === 'rejected') return val;
  } catch {
    // Ignore storage access errors
  }
  return null;
}

function persistConsent(choice: 'accepted' | 'rejected') {
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Ignore storage access errors
  }
  document.documentElement.dataset.cookieConsent = choice;
  window.dispatchEvent(
    new CustomEvent(COOKIE_CONSENT_CHANGE_EVENT, { detail: { consent: choice } }),
  );
}

export default function CookieConsentBanner() {
  const [consent, setConsent] = useState<ConsentChoice>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const stored = readStoredConsent();
    setConsent(stored);
    if (stored) {
      document.documentElement.dataset.cookieConsent = stored;
    } else {
      setIsOpen(true);
    }

    const handleOpen = () => setIsOpen(true);
    window.addEventListener(OPEN_COOKIE_CONSENT_EVENT, handleOpen);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && readStoredConsent()) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener(OPEN_COOKIE_CONSENT_EVENT, handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleDecision = (choice: 'accepted' | 'rejected') => {
    persistConsent(choice);
    setConsent(choice);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-4 z-50 mx-auto max-w-4xl px-4"
      role="dialog"
      aria-label="Cookie preferences"
      aria-live="polite"
    >
      <div
        className="flex flex-col gap-4 rounded-2xl border p-4 shadow-2xl backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-4"
        style={{
          borderColor: 'var(--lc-border-strong)',
          backgroundColor: 'var(--lc-glass)',
        }}
      >
        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--lc-text)' }}>
          We use analytics cookies (Google Analytics) to measure site usage. Without your consent,
          measurement is anonymous and cookieless. More information in the{' '}
          <a
            href="/legal#cookies"
            className="font-medium underline underline-offset-2 transition-opacity hover:opacity-80"
            style={{ color: 'var(--lc-liquid)' }}
          >
            cookie policy
          </a>
          .
          {consent && (
            <span
              className="ml-2 inline-block font-mono text-[11px]"
              style={{ color: 'var(--lc-text-muted)' }}
            >
              (Current: {consent})
            </span>
          )}
        </p>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleDecision('rejected')}
            className="cursor-pointer rounded-lg border px-4 py-2 font-mono text-xs font-semibold transition-colors"
            style={{
              borderColor: 'var(--lc-border-strong)',
              backgroundColor: 'var(--lc-surface)',
              color: 'var(--lc-text-strong)',
            }}
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => handleDecision('accepted')}
            className="cursor-pointer rounded-lg border px-4 py-2 font-mono text-xs font-semibold transition-opacity hover:opacity-90"
            style={{
              borderColor: 'var(--lc-liquid)',
              backgroundColor: 'var(--lc-liquid)',
              color: 'var(--lc-bg)',
            }}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
