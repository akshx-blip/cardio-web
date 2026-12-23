import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarCheck,
  Clock,
  GraduationCap,
  Languages,
  X,
} from 'lucide-react';
import { DOCTORS_LIST } from '../data/cardiologyData';
import type { DoctorProfile } from '../types/cardiology';
import { useModalA11y } from '../hooks/useModalA11y';
import { DoctorPortraitArtwork } from './ClinicVisuals';

interface DoctorsSectionProps {
  onBookWithDoctor: (doctorName: string) => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({
  onBookWithDoctor,
}) => {
  const [activeDoctor, setActiveDoctor] = useState<DoctorProfile | null>(null);

  useModalA11y({
    isOpen: Boolean(activeDoctor),
    onClose: () => setActiveDoctor(null),
  });

  return (
    <section id="doctors" className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
              Specialist Doctors &amp; Care Team
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-pine sm:text-4xl lg:text-[2.75rem]">
              Eight dedicated specialists,{' '}
              <span className="italic text-eucalyptus">one coordinated heart team.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-green">
            Every complex case is discussed collaboratively across interventional, imaging,
            electrophysiology, surgical, and rehabilitation specialists.
          </p>
        </div>

        {/* 1 col mobile → 2 col tablet → 4 col desktop */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DOCTORS_LIST.map((doctor, idx) => (
            <motion.article
              key={doctor.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-moss bg-alabaster shadow-[var(--shadow-card)] transition-colors hover:border-eucalyptus/45"
            >
              <DoctorPortraitArtwork
                initials={doctor.initials}
                name={doctor.name}
                badge={doctor.specialtyBadge}
                toneIndex={idx}
                className="aspect-[4/3.6] w-full border-b border-moss/60"
              />

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-[1.4rem] font-semibold leading-snug text-pine">
                    {doctor.name}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] font-semibold text-eucalyptus">
                    {doctor.role}
                  </p>
                  <p className="mt-1 text-[11px] text-gold-deep">
                    {doctor.credentials} · {doctor.experience}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-green">
                    {doctor.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-moss/70 pt-3.5">
                  <button
                    type="button"
                    onClick={() => setActiveDoctor(doctor)}
                    className="flex-1 rounded-full border border-eucalyptus/30 bg-celadon/70 py-2 text-xs font-semibold text-eucalyptus transition hover:border-eucalyptus hover:bg-eucalyptus hover:text-cream"
                  >
                    Read Profile
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Doctor Detail Modal */}
      <AnimatePresence>
        {activeDoctor ? (
          <motion.div
            key="doc-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveDoctor(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeDoctor.name}
            className="fixed inset-0 z-[80] flex items-end justify-center bg-forest-deep/70 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-[1.75rem] border border-moss bg-alabaster shadow-[var(--shadow-elevated)] sm:rounded-[1.75rem]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <DoctorPortraitArtwork
                    initials={activeDoctor.initials}
                    name={activeDoctor.name}
                    badge={activeDoctor.specialtyBadge}
                    toneIndex={DOCTORS_LIST.findIndex((d) => d.id === activeDoctor.id)}
                    className="h-56 w-full sm:h-full"
                  />
                </div>

                <div className="p-6 sm:col-span-7 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-3xl font-semibold leading-tight text-pine">
                        {activeDoctor.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-eucalyptus">
                        {activeDoctor.role}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveDoctor(null)}
                      aria-label="Close doctor profile"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-moss bg-cream text-pine hover:border-eucalyptus hover:bg-celadon"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-pine">
                    <span className="inline-flex items-center gap-1 rounded-full border border-moss bg-cream px-2.5 py-1">
                      <GraduationCap className="h-3.5 w-3.5 text-gold-deep" />
                      {activeDoctor.credentials}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-moss bg-cream px-2.5 py-1">
                      <Languages className="h-3.5 w-3.5 text-gold-deep" />
                      {activeDoctor.languages.join(', ')}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-green">
                    {activeDoctor.bio}
                  </p>

                  <div className="mt-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                      Focus Areas
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {activeDoctor.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-2 text-xs font-medium text-pine"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-eucalyptus" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 rounded-2xl border border-moss bg-linen p-3.5 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold text-eucalyptus">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Consultation Schedule</span>
                    </div>
                    <p className="mt-1 font-medium text-pine">
                      {activeDoctor.consultationDays} · {activeDoctor.consultationHours}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        const docName = activeDoctor.name;
                        setActiveDoctor(null);
                        onBookWithDoctor(docName);
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-eucalyptus px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-eucalyptus-hover"
                    >
                      <CalendarCheck className="h-4 w-4 text-gold-soft" />
                      Book Consultation
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
};
