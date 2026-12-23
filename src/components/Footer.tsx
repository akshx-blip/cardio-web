import React from 'react';
import {
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO, SPECIALIZED_PROCEDURES } from '../data/cardiologyData';
import type { CardiacProcedure } from '../types/cardiology';

interface FooterProps {
  onSelectProcedure: (procedure: CardiacProcedure) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectProcedure }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest pb-24 pt-14 text-cream md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand Summary & Socials */}
          <div>
            <BrandLogo variant="light" size="md" showSubtitle />
            <p className="mt-4 text-xs leading-relaxed text-cream/75">
              A calm, evidence-first cardiology clinic and vascular centre in Prayagraj combining
              preventive diagnostics, radial-first interventions, and unhurried family guidance.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={CLINIC_INFO.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 bg-cream/8 text-cream transition hover:border-gold hover:bg-cream/16"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 bg-cream/8 text-cream transition hover:border-gold hover:bg-cream/16"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 bg-cream/8 text-cream transition hover:border-gold hover:bg-cream/16"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Patient Reviews', id: 'reviews' },
                { label: 'Care Standards', id: 'standards' },
                { label: 'About Dr. Deshmukh', id: 'about' },
                { label: 'Facility & Gallery', id: 'facility' },
                { label: 'Our Doctors', id: 'doctors' },
                { label: 'Contact & Booking', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="transition hover:text-cream"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Cardiac Procedures */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Cardiac Procedures
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-cream/80">
              {SPECIALIZED_PROCEDURES.map((proc) => (
                <li key={proc.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProcedure(proc)}
                    className="text-left transition hover:text-cream"
                  >
                    {proc.number}. {proc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Contact &amp; Location
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-cream/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a href={CLINIC_INFO.phoneHref} className="hover:text-cream tabular-nums">
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-cream">
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>
            <div className="mt-4 rounded-xl border border-cream/14 bg-forest-deep/70 p-3 text-[11px] text-cream/80">
              <p className="font-semibold text-gold">24×7 Emergency Desk</p>
              <a
                href={CLINIC_INFO.emergencyHref}
                className="mt-0.5 block text-sm font-semibold text-cream tabular-nums"
              >
                {CLINIC_INFO.emergencyDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-cream/14 pt-6 text-center text-[11.5px] text-cream/65 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <p>
            NABH Accredited Heart Centre · For medical emergencies call{' '}
            <span className="text-cream tabular-nums">{CLINIC_INFO.emergencyDisplay}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
