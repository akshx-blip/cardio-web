import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  Microscope,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  CARE_PILLARS,
  COMPARISON_TIERS,
  TRUST_TAGS,
} from '../data/cardiologyData';

interface ComparisonSectionProps {
  onBookService: (serviceName: string) => void;
}

const pillarIcons = [Microscope, ClipboardCheck, Users];

export const ComparisonSection: React.FC<ComparisonSectionProps> = ({
  onBookService,
}) => {
  const [selectedTier, setSelectedTier] = useState<string>('diagnostic');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="standards"
      className="border-y border-moss/70 bg-linen py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
              Clinical Standards &amp; Pathways
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-pine sm:text-4xl lg:text-[2.75rem]">
              Compare your <span className="italic text-eucalyptus">cardiac care path.</span>
            </h2>
            <p className="mt-2 text-sm text-slate-green sm:text-[15px]">
              Clear side-by-side guidance separating preventive screening, focused diagnostics, and
              minimally invasive intervention—so you always know what to expect.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToContact}
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-eucalyptus/35 bg-alabaster px-5 py-2.5 text-xs font-semibold text-eucalyptus transition hover:border-eucalyptus hover:bg-eucalyptus hover:text-cream"
          >
            Compare Heart Packages
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 3-Column Interactive Comparison Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {COMPARISON_TIERS.map((tier) => {
            const isSelected = selectedTier === tier.id;
            return (
              <motion.div
                key={tier.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedTier(tier.id)}
                className={`relative flex cursor-pointer flex-col justify-between rounded-[1.5rem] border p-6 transition ${
                  isSelected
                    ? 'border-eucalyptus bg-alabaster shadow-[var(--shadow-soft)] ring-1 ring-eucalyptus/20'
                    : 'border-moss bg-cream shadow-[var(--shadow-card)] hover:border-eucalyptus/45'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                        {tier.subtitle}
                      </span>
                      <h3 className="mt-1 font-display text-[1.75rem] font-semibold leading-tight text-pine">
                        {tier.title}
                      </h3>
                    </div>
                    {tier.recommended ? (
                      <span className="shrink-0 rounded-full bg-celadon px-3 py-1 text-[10.5px] font-semibold text-eucalyptus">
                        Most Requested
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-green">
                    {tier.purpose}
                  </p>

                  <div className="mt-5 space-y-3 rounded-2xl border border-moss/70 bg-linen/75 p-4 text-xs">
                    <div>
                      <p className="font-semibold uppercase tracking-[0.1em] text-slate-green">
                        Typical Duration
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-pine">{tier.duration}</p>
                    </div>
                    <div className="border-t border-moss/60 pt-2.5">
                      <p className="font-semibold uppercase tracking-[0.1em] text-slate-green">
                        When to Consider
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-pine/90">
                        {tier.considerWhen}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {tier.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-pine">
                        <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-celadon text-eucalyptus">
                          <Check className="h-3 w-3" strokeWidth={2.5} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onBookService(tier.bookingService);
                  }}
                  className={`mt-7 w-full rounded-full py-3 text-sm font-semibold transition ${
                    isSelected
                      ? 'bg-eucalyptus text-cream hover:bg-eucalyptus-hover'
                      : 'border border-eucalyptus/35 bg-celadon text-eucalyptus hover:bg-eucalyptus hover:text-cream'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* "How we plan your care" Feature Bar */}
        <div className="mt-12 rounded-[1.6rem] border border-moss bg-alabaster p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-moss/70 pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                Our Methodology
              </p>
              <h3 className="font-display text-2xl font-semibold text-pine sm:text-3xl">
                How we plan your care
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {TRUST_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-moss bg-celadon/80 px-3 py-1 text-[11px] font-semibold text-eucalyptus"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-deep" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CARE_PILLARS.map((pillar, idx) => {
              const Icon = pillarIcons[idx] ?? ShieldCheck;
              return (
                <div key={pillar.title} className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-moss bg-celadon text-eucalyptus">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-semibold text-pine">
                      {pillar.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-green">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
