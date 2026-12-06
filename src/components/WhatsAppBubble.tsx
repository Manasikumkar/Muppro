"use client";

import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/data/retreat";

/** Floating bottom-right WhatsApp quick-chat bubble. */
export function WhatsAppBubble() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Team MUPPRA on WhatsApp"
      className="group fixed bottom-4 right-4 z-40 inline-flex items-center gap-2.5 sm:bottom-6 sm:right-6"
    >
      <span className="pointer-events-none hidden rounded-full border border-forest/15 bg-ivory/95 px-3.5 py-1.5 text-xs font-medium tracking-wide text-forest opacity-0 shadow-md backdrop-blur-sm transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block sm:translate-x-1">
        Chat on WhatsApp
      </span>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(18,51,33,0.28)] ring-2 ring-ivory/90 transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#1EBE5D] sm:h-14 sm:w-14">
        <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
      </span>
    </a>
  );
}
