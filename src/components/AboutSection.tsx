import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import {
  ABOUT_CAROUSEL_SLIDES,
  CARE_PHILOSOPHY,
} from '../data/cardiologyData';
import { ClinicSceneArtwork, type VisualScene } from './ClinicVisuals';

interface AboutSectionProps {
  onOpenBooking: (preselectService?: string) => void;
}

const slideScenes: VisualScene[] = [
  'consultation',
  'echo',
  'cathlab',
  'recovery',
];

const philosophyIcons = [Stethoscope, ShieldCheck, HeartHandshake];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBooking }) => {
  const [index, setIndex] = useState(0);
  const current = ABOUT_CAROUSEL_SLIDES[index];
  const scene = slideScenes[index % slideScenes.length];

  const handlePrev = () =>
    setIndex((prev) =>
      prev === 0 ? ABOUT_CAROUSEL_SLIDES.length - 1 : prev - 1
    );
  const handleNext = () =>
    setIndex((prev) => (prev + 1) % ABOUT_CAROUSEL_SLIDES.length);

  return (
    <section id="about" className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Interactive Image Carousel */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[1.6rem] border border-moss bg-alabaster shadow-[var(--shadow-soft)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0.2, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2, scale: 0.99 }}
                    transition={{ duration: 0.35 }}
                    className="h-full w-full"
                  >
                    <ClinicSceneArtwork
                      scene={scene}
                      className="h-full w-full"
                      label={current.label}
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute right-3 top-3 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous clinic view"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-moss bg-alabaster/90 text-pine transition hover:border-eucalyptus hover:bg-celadon"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next clinic view"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-moss bg-alabaster/90 text-pine transition hover:border-eucalyptus hover:bg-celadon"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-moss/70 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-gold-deep">
                    {current.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-green">
                    {current.caption}
                  </p>
                </div>

                <div
                  className="flex shrink-0 items-center gap-1.5"
                  role="tablist"
                  aria-label="Carousel slide indicators"
                >
                  {ABOUT_CAROUSEL_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === index}
                      aria-label={`View ${slide.label}`}
                      onClick={() => setIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === index
                          ? 'w-7 bg-eucalyptus'
                          : 'w-2 bg-moss-deep hover:bg-slate-green'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Warm First-Person Bio */}
          <div className="lg:col-span-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
              Lead Cardiologist &amp; Founder
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-pine sm:text-4xl lg:text-[2.75rem]">
              Hello, I’m{' '}
              <span className="italic text-eucalyptus">Dr. Aarav Deshmukh</span>
            </h2>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-slate-green">
              MBBS, MD (Medicine), DM (Cardiology) · 18+ Years Experience
            </p>

            <p className="mt-5 text-[15px] leading-relaxed text-slate-green">
              When families hear a heart diagnosis, fear almost always speaks louder than the facts.
              I built Aarogya Heart &amp; Vascular Centre to change that moment—slowing the room
              down, listening to your full story before writing a prescription, and sitting beside
              you to explain every echo reading or angiogram frame in plain language.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-green">
              If medication and thoughtful daily habits can protect your heart safely, that is
              always where we begin. And when a procedure truly helps, our radial-first team guides
              you gently from day-one imaging through confident recovery at home.
            </p>

            {/* 3 Care Philosophy Cards */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {CARE_PHILOSOPHY.map((item, idx) => {
                const Icon = philosophyIcons[idx] ?? ShieldCheck;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-moss bg-alabaster p-4 shadow-[var(--shadow-card)]"
                  >
                    <Icon
                      className="h-5 w-5 text-eucalyptus"
                      strokeWidth={1.65}
                    />
                    <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-pine">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-slate-green">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenBooking('General Cardiology Consultation')}
                className="inline-flex items-center gap-2 rounded-full bg-eucalyptus px-6 py-3 text-sm font-semibold text-cream shadow-[var(--shadow-soft)] transition hover:bg-eucalyptus-hover"
              >
                <CalendarCheck className="h-4 w-4 text-gold-soft" />
                Schedule Consultation
              </button>
              <span className="text-xs text-slate-green">
                Mon – Sat · 9:30 AM – 2:00 PM · 5:00 PM – 7:30 PM
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
