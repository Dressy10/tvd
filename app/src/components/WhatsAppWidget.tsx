import { useState } from 'react';
import { X } from 'lucide-react';

const WHATSAPP_NUMBER = '2348166983061';
const DEFAULT_MESSAGE = "Hello Tricia-Val's Dynasty, I'd like to make an enquiry.";
const STORAGE_KEY = 'tvd-whatsapp-widget-dismissed';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.003 3C8.83 3 3 8.83 3 16c0 2.29.6 4.52 1.74 6.49L3 29l6.69-1.72A12.94 12.94 0 0 0 16 29c7.17 0 13-5.83 13-13S23.17 3 16.003 3Zm0 23.7c-1.95 0-3.86-.53-5.53-1.52l-.4-.24-3.97 1.02 1.06-3.87-.26-.4A10.66 10.66 0 0 1 5.3 16c0-5.9 4.8-10.7 10.7-10.7S26.7 10.1 26.7 16s-4.8 10.7-10.7 10.7Zm5.87-8c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.51-.16-.73.16-.21.32-.83 1.04-1.02 1.26-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.52 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

export default function WhatsAppWidget() {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [open, setOpen] = useState(false);

  if (dismissed) return null;

  const close = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl bg-white shadow-2xl border border-charcoal/10">
          <div className="flex items-center justify-between bg-[#25D366] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-medium">Tricia-Val's Dynasty</p>
              <p className="text-xs opacity-90">Typically replies within the hour</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close WhatsApp chat"
              className="p-1 rounded-full hover:bg-white/20 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 bg-[#efeae2]">
            <p className="inline-block rounded-lg rounded-tl-none bg-white px-3 py-2 text-sm text-charcoal shadow-sm">
              Hi there! 👋 How can we help you today? Ask us anything about our services or bookings.
            </p>
          </div>
          <div className="p-3 bg-white">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1ebe5b] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}

      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Hide WhatsApp chat' : 'Chat with us on WhatsApp'}
          aria-expanded={open}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 hover:bg-[#1ebe5b] transition-all"
        >
          <WhatsAppIcon className="w-8 h-8" />
        </button>
        {!open && (
          <button
            type="button"
            onClick={close}
            aria-label="Dismiss WhatsApp widget"
            className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-charcoal text-white shadow hover:bg-black transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
}
