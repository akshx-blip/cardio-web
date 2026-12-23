import React from 'react';
import { MILESTONE_STATS } from '../data/cardiologyData';
import type { MilestoneStat } from '../types/cardiology';
import { useCountUp } from '../hooks/useCountUp';

const CounterItem: React.FC<{ stat: MilestoneStat }> = ({ stat }) => {
  const { ref, value } = useCountUp(stat.value, 1400);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center rounded-2xl border border-cream/14 bg-cream/6 px-5 py-6 text-center sm:px-6"
    >
      <p className="font-display text-4xl font-semibold leading-none text-cream tabular-nums sm:text-5xl">
        {value.toLocaleString('en-IN')}
        <span className="text-gold">{stat.suffix}</span>
      </p>
      <p className="mt-2.5 text-sm font-semibold text-cream">{stat.label}</p>
      <p className="mt-1 text-[11.5px] text-cream/70">{stat.sublabel}</p>
    </div>
  );
};

export const MilestonesSection: React.FC = () => {
  return (
    <section
      aria-label="Clinical Milestones"
      className="relative overflow-hidden bg-forest py-14 text-cream sm:py-16"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, #4F7D66 0%, transparent 45%), radial-gradient(circle at 80% 80%, #A6905D 0%, transparent 45%)',
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
            Treated Patients &amp; Milestones
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-medium text-cream sm:text-3xl">
            Quiet, consistent clinical excellence since 2011
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MILESTONE_STATS.map((stat) => (
            <CounterItem key={stat.id} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
};
