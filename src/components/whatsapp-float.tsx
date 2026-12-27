"use client";

import { usePathname } from "next/navigation";

/** Invite link of the Mubarati WhatsApp community group. */
export const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/IkchA82F2mFAweKqOKhB1I";

/** Floating "join our WhatsApp group" button; kept out of the way during an exam. */
export function WhatsAppFloat() {
  const path = usePathname();
  if (path.startsWith("/exam/") || path.startsWith("/training/run/") || /^\/training\/written\/[^/]+$/.test(path)) return null;
  return (
    <a
      href={WHATSAPP_GROUP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="انضم إلى مجموعتنا على واتساب"
      className="group fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3 text-white shadow-lg shadow-black/15 transition-transform hover:scale-105 focus-visible:outline-offset-4 md:bottom-6 md:left-6 md:p-3.5"
    >
      <svg viewBox="0 0 32 32" className="size-7" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C8.86 3 3.02 8.84 3.02 16.02c0 2.3.6 4.54 1.74 6.52L3 29l6.62-1.73a13 13 0 0 0 6.42 1.68h.01C23.2 28.95 29 23.11 29 15.93 29 8.76 23.2 3 16.04 3Zm0 23.73h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.24-3.93 1.03 1.05-3.83-.26-.4a10.77 10.77 0 0 1-1.65-5.77c0-5.96 4.85-10.81 10.82-10.81 5.96 0 10.8 4.84 10.8 10.72 0 5.97-4.86 10.8-10.92 10.8Zm5.93-8.09c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.17-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62-.97-.87-1.62-1.93-1.81-2.26-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.54.11-.22.05-.41-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.36c.16.22 2.3 3.5 5.56 4.91.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.62-.38Z" />
      </svg>
      <span className="hidden pe-1 text-sm font-semibold whitespace-nowrap sm:inline">انضم إلى مجموعتنا</span>
    </a>
  );
}
