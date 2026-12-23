import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/cardiologyData';

/**
 * Fixed bottom utility bar rendered on mobile viewports only.
 */
export const MobileActionBar: React.FC = () => {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[55] border-t border-cream/16 bg-forest/96 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md md:hidden"
      role="navigation"
      aria-label="Quick clinic actions"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={CLINIC_INFO.phoneHref}
          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-cream/14 bg-cream/8 py-2 text-[11px] font-semibold text-cream transition active:scale-95"
        >
          <Phone className="h-4 w-4 text-gold" />
          <span>Call Now</span>
        </a>

        <a
          href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
            'Hello Aarogya Heart & Vascular Centre, I would like to book a consultation.'
          )}`}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-eucalyptus py-2 text-[11px] font-semibold text-cream transition active:scale-95"
        >
          <MessageCircle className="h-4 w-4 text-gold-soft" />
          <span>WhatsApp</span>
        </a>

        <a
          href={CLINIC_INFO.mapsEmbedUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-cream/14 bg-cream/8 py-2 text-[11px] font-semibold text-cream transition active:scale-95"
        >
          <MapPin className="h-4 w-4 text-gold" />
          <span>Location</span>
        </a>
      </div>
    </div>
  );
};
