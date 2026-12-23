import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Cpu,
  HeartPulse,
  ScanHeart,
  ShieldPlus,
  Stethoscope,
  Waves,
  X,
  Zap,
} from 'lucide-react';
import {
  GENERAL_TREATMENTS,
  SPECIALIZED_PROCEDURES,
} from '../data/cardiologyData';
import type {
  CardiacProcedure,
  GeneralServiceCategory,
} from '../types/cardiology';
import { useModalA11y } from '../hooks/useModalA11y';

interface ServicesSectionProps {
  selectedProcedure: CardiacProcedure | null;
  onSelectProcedure: (procedure: CardiacProcedure | null) => void;
  onBookService: (serviceName: string) => void;
}

const procedureIconMap: Record<
  CardiacProcedure['iconName'],
  React.FC<{ className?: string; strokeWidth?: number }>
> = {
  'scan-heart': ScanHeart,
  activity: Activity,
  cpu: Cpu,
  waves: Waves,
  'heart-pulse': HeartPulse,
  zap: Zap,
  'shield-plus': ShieldPlus,
  stethoscope: Stethoscope,
};

const GENERAL_CATEGORIES: GeneralServiceCategory[] = [
  'All',
  'Prevention & Risk',
  'Diagnostics & Monitoring',
  'Chronic & Recovery',
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedProcedure,
  onSelectProcedure,
  onBookService,
}) => {
  const [generalCategory, setGeneralCategory] =
    useState<GeneralServiceCategory>('All');

  useModalA11y({
    isOpen: Boolean(selectedProcedure),
    onClose: () => onSelectProcedure(null),
  });

  const filteredGeneral = useMemo(() => {
    if (generalCategory === 'All') return GENERAL_TREATMENTS;
    return GENERAL_TREATMENTS.filter((t) => t.category === generalCategory);
  }, [generalCategory]);

  return (
    <section id="procedures" className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part A — Specialized Cardiac Procedures (01–08) */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
              Specialized Cardiac Procedures
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-pine sm:text-4xl lg:text-[2.75rem]">
              Eight focused pathways for{' '}
              <span className="italic text-eucalyptus">accurate heart care.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-green">
            Select any procedure card to review preparation notes, typical duration, recovery
            expectations, and direct booking options.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALIZED_PROCEDURES.map((proc) => {
            const Icon = procedureIconMap[proc.iconName];
            return (
              <motion.button
                key={proc.id}
                type="button"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => onSelectProcedure(proc)}
                className="group flex h-full flex-col justify-between rounded-[1.35rem] border border-moss bg-alabaster p-5 text-left shadow-[var(--shadow-card)] transition-colors hover:border-eucalyptus/55 hover:bg-celadon/45"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-display text-3xl font-semibold leading-none text-gold-deep/85 tabular-nums">
                      {proc.number}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-moss bg-celadon/75 text-eucalyptus transition group-hover:bg-eucalyptus group-hover:text-cream">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                    </span>
                  </div>

                  <span className="mt-4 inline-block rounded-full border border-moss/80 bg-ivory px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-eucalyptus">
                    {proc.tag}
                  </span>

                  <h3 className="mt-2.5 font-display text-[1.42rem] font-semibold leading-snug text-pine group-hover:text-eucalyptus">
                    {proc.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-slate-green">
                    {proc.shortDescription}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-moss/70 pt-3.5 text-xs font-semibold text-eucalyptus">
                  <span>View details</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Part B — General Cardiology Treatments */}
        <div
          id="general-care"
          className="mt-16 rounded-[1.8rem] border border-moss bg-linen p-6 shadow-[var(--shadow-card)] sm:p-8 lg:mt-20 lg:p-10"
        >
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                General Cardiology Clinics
              </span>
              <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-pine sm:text-[2.25rem]">
                Everyday heart &amp; vascular support
              </h3>
              <p className="mt-2 text-sm text-slate-green">
                Long-term prevention, blood pressure calibration, lipid management, and reassuring
                second opinions designed around real Indian lifestyles.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter general cardiology services"
            >
              {GENERAL_CATEGORIES.map((category) => {
                const isActive = generalCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setGeneralCategory(category)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? 'border-eucalyptus bg-eucalyptus text-cream'
                        : 'border-moss bg-alabaster text-slate-green hover:border-eucalyptus/45 hover:text-pine'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {filteredGeneral.map((treatment) => (
              <motion.div
                layout
                key={treatment.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-between rounded-2xl border border-moss bg-alabaster p-4 transition hover:border-eucalyptus/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-deep">
                      {treatment.category.split(' ')[0]}
                    </span>
                    <span className="text-[10.5px] text-slate-green tabular-nums">
                      {treatment.typicalVisit}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-xl font-semibold leading-snug text-pine">
                    {treatment.title}
                  </h4>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-green">
                    {treatment.description}
                  </p>
                  <ul className="mt-3 space-y-1">
                    {treatment.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-1.5 text-[11px] font-medium text-pine/85"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onBookService(treatment.title)}
                  className="mt-4 w-full rounded-full border border-moss bg-celadon/65 py-1.5 text-[11.5px] font-semibold text-eucalyptus transition hover:border-eucalyptus hover:bg-eucalyptus hover:text-cream"
                >
                  Book Visit
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Procedure Detail Modal / Drawer */}
      <AnimatePresence>
        {selectedProcedure ? (
          <motion.div
            key="proc-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectProcedure(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProcedure.title}
            className="fixed inset-0 z-[80] flex items-end justify-center bg-forest-deep/70 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-[1.75rem] border border-moss bg-alabaster p-6 shadow-[var(--shadow-elevated)] sm:rounded-[1.75rem] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-2xl font-semibold text-gold-deep tabular-nums">
                      {selectedProcedure.number}
                    </span>
                    <span className="rounded-full bg-celadon px-3 py-1 text-[11px] font-semibold text-eucalyptus">
                      {selectedProcedure.tag}
                    </span>
                    <span className="hidden rounded-full border border-moss px-2.5 py-0.5 text-[10.5px] text-slate-green sm:inline">
                      {selectedProcedure.group}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-semibold leading-tight text-pine sm:text-4xl">
                    {selectedProcedure.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProcedure(null)}
                  aria-label="Close procedure details"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-moss bg-cream text-pine transition hover:border-eucalyptus hover:bg-celadon"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-green sm:text-[15px]">
                {selectedProcedure.fullDescription}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-moss bg-cream p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold-deep">
                    <Clock className="h-3.5 w-3.5" />
                    Typical Duration
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-pine">
                    {selectedProcedure.duration}
                  </p>
                </div>

                <div className="rounded-2xl border border-moss bg-cream p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold-deep">
                    <HeartPulse className="h-3.5 w-3.5" />
                    Recovery Expectations
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-pine">
                    {selectedProcedure.recovery}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-moss bg-ivory p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-eucalyptus">
                  Preparation Notes
                </p>
                <p className="mt-1.5 text-sm text-pine/90">
                  {selectedProcedure.preparation}
                </p>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-green">
                  When clinicians recommend this
                </p>
                <ul className="mt-2.5 space-y-2">
                  {selectedProcedure.idealFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-pine"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-eucalyptus" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-moss/75 pt-5">
                <button
                  type="button"
                  onClick={() => onSelectProcedure(null)}
                  className="rounded-full border border-moss px-5 py-2.5 text-sm font-medium text-slate-green transition hover:border-eucalyptus hover:text-pine"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedProcedure.title;
                    onSelectProcedure(null);
                    onBookService(name);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-eucalyptus px-6 py-2.5 text-sm font-semibold text-cream transition hover:bg-eucalyptus-hover"
                >
                  <CalendarCheck className="h-4 w-4 text-gold-soft" />
                  Book {selectedProcedure.title}
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
};
