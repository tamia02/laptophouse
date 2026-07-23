"use client";

import { Phone, MapPin, MessageCircle } from "lucide-react";
import { business } from "@/lib/site-data";

export default function StickyCTA() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/10 px-3 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:${business.phoneHref}`}
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-amber py-2.5 text-charcoal"
        >
          <Phone size={18} />
          <span className="text-[11px] font-semibold">Call</span>
        </a>
        <a
          href={business.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-[#25D366] py-2.5 text-charcoal"
        >
          <MessageCircle size={18} />
          <span className="text-[11px] font-semibold">WhatsApp</span>
        </a>
        <a
          href={business.address.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 py-2.5 text-white"
        >
          <MapPin size={18} />
          <span className="text-[11px] font-semibold">Directions</span>
        </a>
      </div>
    </div>
  );
}
