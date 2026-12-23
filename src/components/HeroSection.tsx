import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  FileSearch,
  HeartHandshake,
  Instagram,
  Phone,
  ShieldCheck,
  Star,
  Youtube,
} from 'lucide-react';
import { ClinicSceneArtwork } from './ClinicVisuals';
import { CLINIC_INFO, INTENT_SHORTCUTS } from '../data/cardiologyData';
import type { IntentShortcut } from '../types/cardiology';

interface HeroSectionProps {
  onOpenBooking: (preselectService?: string) => void;
  onPreselectService: (service: string) => void;
}

const iconMap: Record<IntentShortcut['iconName'], React.FC<{ className?: string; strokeWidth?: number }>> = {
  'alert-circle': AlertCircle,
  'heart-handshake': HeartHandshake,
  activity: Activity,
  'file-search': FileSearch,
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBooking,
  onPreselectService,
}) => {
  const handleIntentClick = (shortcut: IntentShortcut) => {
    if (shortcut.preselectService) {
      onPreselectService(shortcut.preselectService);
    }
    const el = document.getElementById(shortcut.targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative overflow-hidden bg-cream">
      {/* Calm botanical-architectural backdrop with cream-ivory overlay */}
      <div className="absolute inset-0">
        <ClinicSceneArtwork scene="hero" compact className="h-full w-full opacity-80" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(108deg, rgba(245,243,236,0.96) 0%, rgba(245,243,236,0.88) 48%, rgba(245,243,236,0.62) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
          style={{
            background: 'linear-gradient(to top, #F5F3EC 0%, rgba(245,243,236,0) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Belief Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-moss bg-alabaster/90 px-3.5 py-1.5 text-[11.5px] font-medium text-pine shadow-[var(--shadow-card)]"
            >
              <span className="inline-flex items-center gap-1 text-gold-deep tabular-nums">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                {CLINIC_INFO.rating} Google Rated
              </span>
              <span className="text-moss-deep">•</span>
              <span className="inline-flex items-center gap-1 text-eucalyptus">
                <ShieldCheck className="h-3.5 w-3.5" />
                NABH Accredited
              </span>
              <span className="hidden text-moss-deep sm:inline">•</span>
              <span className="hidden text-slate-green sm:inline">Civil Lines, Prayagraj</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-display text-[2.7rem] font-medium leading-[1.06] tracking-[-0.015em] text-pine sm:text-6xl lg:text-[4.2rem]"
            >
              Every heartbeat deserves{' '}
              <span className="italic text-eucalyptus">unhurried care.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-slate-green sm:text-[17px]"
            >
              At Aarogya Heart &amp; Vascular Centre, senior cardiologists take the time to explain
              every ECG, echo, and treatment option in plain language—uniting preventive diagnostics,
              evidence-based protocols, and calm family guidance under one serene roof.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 rounded-full bg-eucalyptus px-6 py-3.5 text-sm font-semibold text-cream shadow-[var(--shadow-soft)] transition hover:bg-eucalyptus-hover"
              >
                <CalendarCheck className="h-4.5 w-4.5 text-gold-soft" />
                Book An Appointment
              </button>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-eucalyptus/30 bg-alabaster px-6 py-3.5 text-sm font-semibold text-pine shadow-[var(--shadow-card)] transition hover:border-eucalyptus hover:bg-celadon"
              >
                <Phone className="h-4 w-4 text-eucalyptus" />
                Call Clinic
              </a>
            </motion.div>

            {/* Compact Channel Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-7 flex flex-wrap items-center gap-3 text-xs text-slate-green"
            >
              <span className="font-medium text-pine/85">
                Patient heart-health talks &amp; clinic walkthroughs:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={CLINIC_INFO.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-moss bg-alabaster px-3 py-1 font-medium text-pine transition hover:border-eucalyptus hover:bg-celadon"
                >
                  <Youtube className="h-3.5 w-3.5 text-emergency" />
                  YouTube
                </a>
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-moss bg-alabaster px-3 py-1 font-medium text-pine transition hover:border-eucalyptus hover:bg-celadon"
                >
                  <Instagram className="h-3.5 w-3.5 text-eucalyptus" />
                  Instagram
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Quick Trust Editorial Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-[1.5rem] border border-moss bg-alabaster/95 shadow-[var(--shadow-soft)]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ClinicSceneArtwork scene="consultation" className="h-full w-full" />
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                  A Calm Standard of Care
                </p>
                <p className="mt-1.5 font-display text-2xl font-medium leading-snug text-pine">
                  “Clear explanations before prescriptions—so every family leaves reassured.”
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-moss/70 pt-3.5 text-xs text-slate-green">
                  <span>24×7 Emergency Cath Lab</span>
                  <span className="font-semibold text-eucalyptus tabular-nums">
                    {CLINIC_INFO.emergencyDisplay}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick-Start Intent Grid ("How can we help today?") */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="mt-12 rounded-[1.6rem] border border-moss bg-alabaster/92 p-5 shadow-[var(--shadow-soft)] sm:p-6 lg:mt-16"
        >
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                Quick-Start Guide
              </span>
              <h2 className="font-display text-2xl font-semibold text-pine sm:text-[1.75rem]">
                How can we help today?
              </h2>
            </div>
            <p className="text-xs text-slate-green">
              Choose a starting point to jump straight to the right care team
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {INTENT_SHORTCUTS.map((item) => {
              const Icon = iconMap[item.iconName];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleIntentClick(item)}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-moss/80 bg-celadon/85 p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-eucalyptus/45 hover:bg-celadon-strong"
                >
                  <div>
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-moss bg-alabaster text-eucalyptus transition group-hover:bg-eucalyptus group-hover:text-cream">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-display text-xl font-semibold leading-snug text-pine">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-green">{item.subtitle}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-eucalyptus">
                    <span>{item.actionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
