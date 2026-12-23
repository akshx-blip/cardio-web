import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  Menu,
  Phone,
  Star,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO, SPECIALIZED_PROCEDURES } from '../data/cardiologyData';
import type { CardiacProcedure, ProcedureGroup } from '../types/cardiology';
import { useScrolled } from '../hooks/useScrolled';

interface NavbarProps {
  onOpenBooking: (preselectService?: string) => void;
  onSelectProcedure: (procedure: CardiacProcedure) => void;
}

const GROUP_ORDER: ProcedureGroup[] = [
  'Diagnostics & Prevention',
  'Interventional Procedures',
  'Rhythm & Chronic Care',
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onSelectProcedure }) => {
  const scrolled = useScrolled(40);
  const [openMenu, setOpenMenu] = useState<'services' | 'procedures' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<'services' | 'procedures' | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  // Close dropdowns on outside click or Escape
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  // Lock scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navigateTo = (id: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full">
      {/* Top Utility Strip (Deep Forest, hides gently on compact mobile) */}
      <div className="hidden border-b border-cream/14 bg-forest-deep text-cream/85 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 text-[11.5px] lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              <span>{CLINIC_INFO.address}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gold" />
              <span>{CLINIC_INFO.hoursShort}</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <span className="inline-flex items-center gap-1 rounded-full border border-gold/35 bg-gold/15 px-2.5 py-0.5 font-medium text-cream tabular-nums">
              <Star className="h-3 w-3 fill-gold text-gold" />
              <span>{CLINIC_INFO.rating}</span>
              <span className="text-cream/70">({CLINIC_INFO.reviewCount})</span>
            </span>
            <a
              href={CLINIC_INFO.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-cream/90 transition hover:text-gold"
            >
              Google Reviews
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Translucent Deep Forest Navbar */}
      <nav
        aria-label="Primary Navigation"
        className={`nav-glass transition-shadow duration-300 ${
          scrolled ? 'shadow-[var(--shadow-nav)]' : ''
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            className="shrink-0 focus-visible:outline-gold"
          >
            <BrandLogo variant="light" size="md" showSubtitle />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 lg:flex xl:gap-2">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="rounded-full px-3 py-2 text-[13.5px] font-medium text-cream/90 transition hover:bg-cream/10 hover:text-cream"
            >
              Home
            </button>

            {/* Services Mega-Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('services')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'services'}
                onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
                className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13.5px] font-medium text-cream/90 transition hover:bg-cream/10 hover:text-cream"
              >
                Services
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openMenu === 'services' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openMenu === 'services' ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-1/2 top-full w-[680px] -translate-x-1/2 pt-3"
                  >
                    <div className="rounded-2xl border border-moss bg-alabaster p-5 text-pine shadow-[var(--shadow-elevated)]">
                      <div className="grid grid-cols-3 gap-5">
                        {GROUP_ORDER.map((group) => {
                          const items = SPECIALIZED_PROCEDURES.filter((p) => p.group === group);
                          return (
                            <div key={group}>
                              <p className="mb-2.5 border-b border-moss/70 pb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                                {group}
                              </p>
                              <ul className="space-y-1.5">
                                {items.map((proc) => (
                                  <li key={proc.id}>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenMenu(null);
                                        onSelectProcedure(proc);
                                      }}
                                      className="group w-full rounded-lg px-2 py-1.5 text-left transition hover:bg-celadon"
                                    >
                                      <span className="block text-[12.5px] font-semibold text-pine group-hover:text-eucalyptus">
                                        {proc.title}
                                      </span>
                                      <span className="block text-[11px] text-slate-green">
                                        {proc.tag}
                                      </span>
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-moss/70 pt-3">
                        <span className="text-xs text-slate-green">
                          Explore all 10 general cardiology clinics &amp; preventive programs.
                        </span>
                        <button
                          type="button"
                          onClick={() => navigateTo('general-care')}
                          className="text-xs font-semibold text-eucalyptus hover:underline"
                        >
                          View General Cardiology →
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Procedures Dropdown (8 Specialized Procedures) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('procedures')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'procedures'}
                onClick={() => setOpenMenu(openMenu === 'procedures' ? null : 'procedures')}
                className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13.5px] font-medium text-cream/90 transition hover:bg-cream/10 hover:text-cream"
              >
                Procedures
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openMenu === 'procedures' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openMenu === 'procedures' ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-1/2 top-full w-[460px] -translate-x-1/2 pt-3"
                  >
                    <div className="rounded-2xl border border-moss bg-alabaster p-4 text-pine shadow-[var(--shadow-elevated)]">
                      <p className="mb-2.5 px-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                        8 Specialized Cardiac Procedures
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {SPECIALIZED_PROCEDURES.map((proc) => (
                          <button
                            key={proc.id}
                            type="button"
                            onClick={() => {
                              setOpenMenu(null);
                              onSelectProcedure(proc);
                            }}
                            className="flex items-start gap-2.5 rounded-xl px-2.5 py-2 text-left transition hover:bg-celadon"
                          >
                            <span className="mt-0.5 text-[11px] font-semibold text-gold-deep tabular-nums">
                              {proc.number}
                            </span>
                            <div>
                              <span className="block text-[12.5px] font-semibold leading-tight text-pine">
                                {proc.title}
                              </span>
                              <span className="block text-[10.5px] text-slate-green">
                                {proc.tag}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {[
              { label: 'Reviews', id: 'reviews' },
              { label: 'Facility', id: 'facility' },
              { label: 'Doctors', id: 'doctors' },
              { label: 'Contact', id: 'contact' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className="rounded-full px-3 py-2 text-[13.5px] font-medium text-cream/90 transition hover:bg-cream/10 hover:text-cream"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={CLINIC_INFO.phoneHref}
              className="hidden items-center gap-1.5 rounded-full border border-cream/25 bg-cream/8 px-3.5 py-2 text-[12.5px] font-medium text-cream transition hover:bg-cream/16 sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              <span className="hidden xl:inline tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
              <span className="xl:hidden">Call</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="hidden rounded-full bg-cream px-4 py-2 text-[12.5px] font-semibold text-forest transition hover:bg-celadon sm:inline-flex"
            >
              Book Consultation
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 bg-cream/10 text-cream transition hover:bg-cream/20 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[70] bg-forest-deep/60 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              role="dialog"
              aria-label="Mobile Navigation"
              className="fixed inset-y-0 right-0 z-[75] flex w-[88vw] max-w-sm flex-col bg-forest text-cream shadow-[var(--shadow-elevated)] lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-cream/14 px-5 py-4">
                <BrandLogo variant="light" size="sm" showSubtitle />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream hover:bg-cream/10"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5">
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className="w-full rounded-xl px-3 py-2.5 text-left text-base font-medium text-cream hover:bg-cream/10"
                  >
                    Home
                  </button>

                  {/* Services Accordion */}
                  <div className="rounded-xl border border-cream/12 bg-cream/5">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileAccordion(mobileAccordion === 'services' ? null : 'services')
                      }
                      className="flex w-full items-center justify-between px-3 py-2.5 text-left text-base font-medium text-cream"
                    >
                      <span>Services</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileAccordion === 'services' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {mobileAccordion === 'services' ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-3 border-t border-cream/10 px-3 pb-3 pt-2.5">
                            {GROUP_ORDER.map((group) => (
                              <div key={group}>
                                <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
                                  {group}
                                </p>
                                <div className="space-y-1">
                                  {SPECIALIZED_PROCEDURES.filter((p) => p.group === group).map(
                                    (proc) => (
                                      <button
                                        key={proc.id}
                                        type="button"
                                        onClick={() => {
                                          setMobileOpen(false);
                                          onSelectProcedure(proc);
                                        }}
                                        className="block w-full rounded-lg px-2 py-1 text-left text-xs text-cream/85 hover:bg-cream/10"
                                      >
                                        {proc.title}
                                      </button>
                                    )
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>

                  {/* Procedures Accordion */}
                  <div className="rounded-xl border border-cream/12 bg-cream/5">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileAccordion(mobileAccordion === 'procedures' ? null : 'procedures')
                      }
                      className="flex w-full items-center justify-between px-3 py-2.5 text-left text-base font-medium text-cream"
                    >
                      <span>Procedures (01–08)</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileAccordion === 'procedures' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {mobileAccordion === 'procedures' ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-1 border-t border-cream/10 px-3 pb-3 pt-2.5">
                            {SPECIALIZED_PROCEDURES.map((proc) => (
                              <button
                                key={proc.id}
                                type="button"
                                onClick={() => {
                                  setMobileOpen(false);
                                  onSelectProcedure(proc);
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs text-cream/85 hover:bg-cream/10"
                              >
                                <span className="font-semibold text-gold tabular-nums">
                                  {proc.number}
                                </span>
                                <span>{proc.title}</span>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>

                  {[
                    { label: 'Reviews', id: 'reviews' },
                    { label: 'Facility & Gallery', id: 'facility' },
                    { label: 'Doctors & Team', id: 'doctors' },
                    { label: 'Contact & Booking', id: 'contact' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className="w-full rounded-xl px-3 py-2.5 text-left text-base font-medium text-cream hover:bg-cream/10"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {/* Clinic Meta Info */}
                <div className="mt-6 space-y-2.5 rounded-2xl border border-cream/14 bg-forest-deep/70 p-4 text-xs text-cream/80">
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                    <span>{CLINIC_INFO.address}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                    <span>{CLINIC_INFO.hoursShort}</span>
                  </div>
                  <div className="flex items-center gap-1.5 pt-1 text-cream">
                    <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                    <span className="font-semibold tabular-nums">{CLINIC_INFO.rating} / 5.0</span>
                    <span className="text-cream/65">Google Rated</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-cream/14 p-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full rounded-full bg-cream py-3 text-sm font-semibold text-forest transition hover:bg-celadon"
                >
                  Book Consultation
                </button>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-cream/25 py-2.5 text-sm font-medium text-cream transition hover:bg-cream/10"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  Call {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
};
