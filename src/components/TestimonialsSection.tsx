import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  Quote,
  Star,
  X,
} from 'lucide-react';
import {
  CLINIC_INFO,
  PATIENT_REVIEWS,
  VIDEO_TESTIMONIALS,
} from '../data/cardiologyData';
import type { ReviewCategory, VideoTestimonial } from '../types/cardiology';
import { useModalA11y } from '../hooks/useModalA11y';
import { ClinicSceneArtwork, type VisualScene } from './ClinicVisuals';

const CATEGORIES: ReviewCategory[] = [
  'All',
  'Diagnostics',
  'Angioplasty',
  'Preventive Care',
];

const videoScenes: Record<string, VisualScene> = {
  'vid-1': 'recovery',
  'vid-2': 'echo',
  'vid-3': 'consultation',
};

export const TestimonialsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ReviewCategory>('All');
  const [activeVideo, setActiveVideo] = useState<VideoTestimonial | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useModalA11y({
    isOpen: Boolean(activeVideo),
    onClose: () => setActiveVideo(null),
  });

  const filteredReviews = useMemo(() => {
    if (activeCategory === 'All') return PATIENT_REVIEWS;
    return PATIENT_REVIEWS.filter((r) => r.category === activeCategory);
  }, [activeCategory]);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(300, Math.round(el.clientWidth * 0.78));
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="reviews"
      className="relative border-y border-moss/70 bg-linen py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Google Rating Badge */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
              Patient Stories &amp; Trust
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-pine sm:text-4xl lg:text-[2.75rem]">
              Voices of families who felt{' '}
              <span className="italic text-eucalyptus">heard and reassured.</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-green sm:text-[15px]">
              Verified reflections on unhurried consultations, clear echo &amp; ECG reporting,
              post-angioplasty recovery care, and our calm support staff.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3.5 rounded-2xl border border-moss bg-alabaster px-4 py-3 shadow-[var(--shadow-card)]">
              <div className="text-right">
                <p className="text-xl font-bold leading-none text-pine tabular-nums">
                  {CLINIC_INFO.rating}{' '}
                  <span className="text-xs font-medium text-slate-green">/ 5.0</span>
                </p>
                <div className="mt-1 flex items-center gap-0.5 text-gold" aria-label="4.9 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                  ))}
                </div>
              </div>
              <div className="h-9 w-px bg-moss" />
              <div className="text-xs">
                <p className="font-semibold text-pine">Google Rating</p>
                <p className="text-slate-green tabular-nums">{CLINIC_INFO.reviewCount} reviews</p>
              </div>
            </div>

            <a
              href={CLINIC_INFO.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-eucalyptus/30 bg-celadon px-4 py-2.5 text-xs font-semibold text-eucalyptus transition hover:border-eucalyptus hover:bg-eucalyptus hover:text-cream"
            >
              View Google Reviews
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Category Filter Pills + Desktop Carousel Arrows */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter patient reviews">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    if (trackRef.current) {
                      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                    }
                  }}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? 'border-eucalyptus bg-eucalyptus text-cream shadow-[var(--shadow-card)]'
                      : 'border-moss bg-alabaster text-slate-green hover:border-eucalyptus/45 hover:text-pine'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Previous reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-moss bg-alabaster text-pine transition hover:border-eucalyptus hover:bg-celadon"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Next reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-moss bg-alabaster text-pine transition hover:border-eucalyptus hover:bg-celadon"
            >
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Swipeable Review Slider */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
        >
          {filteredReviews.map((review) => (
            <motion.article
              layout
              key={review.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex w-[86vw] max-w-[380px] shrink-0 snap-start flex-col justify-between rounded-[1.4rem] border border-moss bg-alabaster p-6 shadow-[var(--shadow-card)] sm:w-[360px] lg:w-[380px]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-0.5 text-gold" aria-label={`${review.rating} stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-gold/65" strokeWidth={1.6} />
                </div>

                <p className="mt-4 font-display text-[1.18rem] leading-relaxed text-pine">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-5 border-t border-moss/70 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold text-pine">{review.name}</span>
                      {review.verified ? (
                        <BadgeCheck className="h-3.5 w-3.5 text-eucalyptus" />
                      ) : null}
                    </div>
                    <p className="text-[11.5px] text-slate-green">
                      {review.location} · {review.date}
                    </p>
                  </div>
                  <span className="rounded-full bg-celadon px-2.5 py-1 text-[10.5px] font-semibold text-eucalyptus">
                    {review.category}
                  </span>
                </div>
                <p className="mt-2 text-[11px] font-medium text-gold-deep">
                  Care: {review.treatment}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compact Video Testimonial Cards */}
        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">
              Patient Video Stories
            </p>
            <span className="text-xs text-slate-green">Tap to preview story notes</span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {VIDEO_TESTIMONIALS.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-moss bg-alabaster text-left shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-eucalyptus/45"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <ClinicSceneArtwork
                    scene={videoScenes[video.id] ?? 'recovery'}
                    compact
                    className="h-full w-full transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-forest-deep/30 transition group-hover:bg-forest-deep/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/55 bg-cream/92 text-forest shadow-[var(--shadow-soft)] transition group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-forest" />
                    </span>
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 rounded-full bg-forest-deep/85 px-2.5 py-0.5 text-[11px] font-medium text-cream tabular-nums">
                    {video.duration}
                  </span>
                  <span className="absolute left-2.5 top-2.5 rounded-full border border-cream/25 bg-forest-deep/75 px-2.5 py-0.5 text-[10.5px] font-medium text-cream">
                    {video.category}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="font-display text-xl font-semibold leading-snug text-pine group-hover:text-eucalyptus">
                    {video.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-green">{video.patientName}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Video Testimonial Modal */}
      <AnimatePresence>
        {activeVideo ? (
          <motion.div
            key="vid-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-forest-deep/75 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-[1.6rem] border border-moss bg-alabaster shadow-[var(--shadow-elevated)]"
            >
              <div className="relative aspect-[16/9] w-full">
                <ClinicSceneArtwork
                  scene={videoScenes[activeVideo.id] ?? 'recovery'}
                  compact
                  className="h-full w-full"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-forest-deep/45 px-6 text-center text-cream">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-cream/40 bg-cream/18">
                    <Play className="ml-0.5 h-6 w-6 fill-cream text-cream" />
                  </span>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-soft">
                    Video Preview · {activeVideo.duration}
                  </p>
                  <p className="mt-1 max-w-md text-xs text-cream/85">
                    Embed your hosted YouTube or patient story reel URL here for instant playback.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video preview"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-forest-deep/80 text-cream transition hover:bg-forest-deep"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-celadon px-3 py-1 text-[11px] font-semibold text-eucalyptus">
                    {activeVideo.category}
                  </span>
                  <span className="text-xs text-slate-green">{activeVideo.patientName}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-pine">
                  {activeVideo.title}
                </h3>
                <p className="mt-2 font-display text-lg italic text-eucalyptus">
                  {activeVideo.quote}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-green">
                  {activeVideo.summary}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
};
