import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  FACILITY_HIGHLIGHTS,
  FACILITY_SLIDES,
  GALLERY_PHOTOS,
} from '../data/cardiologyData';
import { useModalA11y } from '../hooks/useModalA11y';
import { ClinicSceneArtwork, type VisualScene } from './ClinicVisuals';

const facilitySceneMap: Record<string, VisualScene> = {
  'fac-cathlab': 'cathlab',
  'fac-echo': 'echo',
  'fac-holter': 'holter',
  'fac-recovery': 'recovery',
};

const gallerySceneMap: Record<string, VisualScene> = {
  'gal-1': 'hero',
  'gal-2': 'consultation',
  'gal-3': 'echo',
  'gal-4': 'cathlab',
  'gal-5': 'holter',
  'gal-6': 'recovery',
};

export const ClinicTourSection: React.FC = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentSlide = FACILITY_SLIDES[slideIndex];

  const prevSlide = () =>
    setSlideIndex((prev) =>
      prev === 0 ? FACILITY_SLIDES.length - 1 : prev - 1
    );
  const nextSlide = () =>
    setSlideIndex((prev) => (prev + 1) % FACILITY_SLIDES.length);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : prev === 0 ? GALLERY_PHOTOS.length - 1 : prev - 1
    );
  }, []);
  const nextLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  }, []);

  useModalA11y({
    isOpen: lightboxIndex !== null,
    onClose: closeLightbox,
    onPrev: prevLightbox,
    onNext: nextLightbox,
  });

  const activePhoto =
    lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <section
      id="facility"
      className="border-y border-moss/70 bg-linen py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
              Clinic Tour &amp; High-Tech Facilities
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-pine sm:text-4xl lg:text-[2.75rem]">
              Built for precision—styled for{' '}
              <span className="italic text-eucalyptus">quiet calm.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FACILITY_HIGHLIGHTS.map((highlight) => (
              <span
                key={highlight}
                className="inline-flex items-center gap-1.5 rounded-full border border-moss bg-celadon px-3.5 py-1.5 text-xs font-semibold text-eucalyptus"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-gold-deep" />
                {highlight}
              </span>
            ))}
          </div>
        </div>

        {/* 01 / 04 Showcase Slider */}
        <div className="mt-9 overflow-hidden rounded-[1.75rem] border border-moss bg-alabaster shadow-[var(--shadow-soft)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative aspect-[16/11] w-full lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0.25, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full"
                >
                  <ClinicSceneArtwork
                    scene={facilitySceneMap[currentSlide.id] ?? 'cathlab'}
                    className="h-full w-full"
                    label={currentSlide.title}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-semibold text-gold-deep tabular-nums">
                    {currentSlide.indexLabel}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous facility"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-moss bg-cream text-pine transition hover:border-eucalyptus hover:bg-celadon"
                    >
                      <ChevronLeft className="h-4.5 w-4.5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next facility"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-moss bg-cream text-pine transition hover:border-eucalyptus hover:bg-celadon"
                    >
                      <ChevronRight className="h-4.5 w-4.5" />
                    </button>
                  </div>
                </div>

                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-eucalyptus">
                  {currentSlide.subtitle}
                </p>
                <h3 className="mt-1.5 font-display text-3xl font-semibold leading-tight text-pine">
                  {currentSlide.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-green">
                  {currentSlide.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {currentSlide.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full border border-moss bg-linen px-3 py-1 text-[11px] font-medium text-pine"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 grid grid-cols-4 gap-2 border-t border-moss/70 pt-5">
                {FACILITY_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className={`rounded-lg py-1.5 text-[11px] font-semibold transition tabular-nums ${
                      idx === slideIndex
                        ? 'bg-eucalyptus text-cream'
                        : 'bg-cream text-slate-green hover:bg-celadon hover:text-pine'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Facility Photo Gallery Grid */}
        <div className="mt-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-2xl font-semibold text-pine">
              Facility Gallery
            </h3>
            <p className="text-xs text-slate-green">
              Click any image to open full-screen view (use ← / → / Esc keys)
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group overflow-hidden rounded-2xl border border-moss bg-alabaster text-left shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-eucalyptus/45"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <ClinicSceneArtwork
                    scene={gallerySceneMap[photo.id] ?? 'consultation'}
                    className="h-full w-full transition duration-500 group-hover:scale-105"
                    label={photo.title}
                  />
                  <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-cream/30 bg-forest-deep/75 text-cream opacity-0 transition group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.13em] text-gold-deep">
                    {photo.area}
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-pine">
                    {photo.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Screen Keyboard-Accessible Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto !== null && lightboxIndex !== null ? (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-forest-deep/92 p-4 backdrop-blur-sm sm:p-8"
          >
            <div className="mb-4 flex w-full max-w-4xl items-center justify-between text-cream">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(GALLERY_PHOTOS.length).padStart(2, '0')} ·{' '}
                  {activePhoto.area}
                </p>
                <h3 className="font-display text-2xl font-medium sm:text-3xl">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeLightbox();
                }}
                aria-label="Close lightbox"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 bg-cream/10 text-cream transition hover:bg-cream/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0.3, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[1.5rem] border border-cream/20 bg-alabaster shadow-[var(--shadow-elevated)]"
            >
              <div className="aspect-[16/10] w-full">
                <ClinicSceneArtwork
                  scene={gallerySceneMap[activePhoto.id] ?? 'consultation'}
                  className="h-full w-full"
                  label={activePhoto.title}
                />
              </div>
              <div className="flex flex-col justify-between gap-3 border-t border-moss bg-alabaster px-5 py-4 sm:flex-row sm:items-center">
                <p className="text-sm text-slate-green">{activePhoto.caption}</p>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={prevLightbox}
                    aria-label="Previous photo"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-moss bg-cream text-pine hover:border-eucalyptus hover:bg-celadon"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextLightbox}
                    aria-label="Next photo"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-moss bg-cream text-pine hover:border-eucalyptus hover:bg-celadon"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
};
