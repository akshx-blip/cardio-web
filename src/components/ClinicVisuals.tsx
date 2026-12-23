import React from 'react';
import {
  Activity,
  Award,
  HeartPulse,
  MonitorCheck,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Waves,
} from 'lucide-react';

export type VisualScene =
  | 'hero'
  | 'consultation'
  | 'echo'
  | 'cathlab'
  | 'holter'
  | 'recovery';

interface ClinicSceneArtworkProps {
  scene: VisualScene;
  className?: string;
  label?: string;
  compact?: boolean;
}

/**
 * Bespoke, zero-pure-white botanical-editorial architectural visuals for clinic spaces.
 * Renders crisply at any viewport size with zero external network failures.
 */
export const ClinicSceneArtwork: React.FC<ClinicSceneArtworkProps> = ({
  scene,
  className = '',
  label,
  compact = false,
}) => {
  const palette: Record<
    VisualScene,
    {
      bg: string;
      arch: string;
      accent: string;
      tag: string;
      title: string;
      Icon: React.FC<{ className?: string; strokeWidth?: number }>;
    }
  > = {
    hero: {
      bg: 'from-[#E5EAE0] via-[#EEF0E7] to-[#D9E2D6]',
      arch: '#2D5A46',
      accent: '#A6905D',
      tag: 'Civil Lines Atrium',
      title: 'Calm Botanical Sanctuary',
      Icon: HeartPulse,
    },
    consultation: {
      bg: 'from-[#E8EADF] via-[#F2F0E8] to-[#DCE4D9]',
      arch: '#2D5A46',
      accent: '#A6905D',
      tag: 'OPD Wing A',
      title: 'Unhurried Consultation Chamber',
      Icon: Stethoscope,
    },
    echo: {
      bg: 'from-[#DDE6DC] via-[#EAECE3] to-[#D4DFD3]',
      arch: '#1E352B',
      accent: '#A6905D',
      tag: 'Non-Invasive Imaging',
      title: '2D Echo & Colour Doppler Suite',
      Icon: Waves,
    },
    cathlab: {
      bg: 'from-[#223B30] via-[#1E352B] to-[#2C4B3D]',
      arch: '#D8DFD4',
      accent: '#C4AD74',
      tag: 'Interventional Wing',
      title: 'Low-Radiation Digital Cath Lab',
      Icon: MonitorCheck,
    },
    holter: {
      bg: 'from-[#E3E8DE] via-[#EFECE2] to-[#D8E1D5]',
      arch: '#2D5A46',
      accent: '#A6905D',
      tag: 'Rhythm Diagnostics',
      title: 'ECG, TMT & Holter Monitoring Desk',
      Icon: Activity,
    },
    recovery: {
      bg: 'from-[#EAE7DA] via-[#F3F0E7] to-[#DFDFD2]',
      arch: '#2D5A46',
      accent: '#A6905D',
      tag: 'Restorative Care',
      title: 'Private Cardiac Recovery Lounge',
      Icon: ShieldCheck,
    },
  };

  const cfg = palette[scene];
  const isDark = scene === 'cathlab';
  const Icon = cfg.Icon;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${cfg.bg} ${className}`}
      role="img"
      aria-label={label ?? cfg.title}
    >
      {/* Fine architectural grid texture */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 800 560"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`sun-${scene}`} cx="78%" cy="18%" r="60%">
            <stop
              offset="0%"
              stopColor={isDark ? '#A6905D' : '#FAF9F4'}
              stopOpacity={isDark ? '0.24' : '0.78'}
            />
            <stop offset="100%" stopColor={isDark ? '#1E352B' : '#EAEBE1'} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="800" height="560" fill={`url(#sun-${scene})`} />

        {/* Architectural arch silhouettes */}
        <path
          d="M110 560V245C110 154 184 80 275 80C366 80 440 154 440 245V560"
          fill={isDark ? 'rgba(245,243,236,0.04)' : 'rgba(45,90,70,0.05)'}
          stroke={isDark ? 'rgba(245,243,236,0.16)' : 'rgba(45,90,70,0.16)'}
          strokeWidth="1.5"
        />
        <path
          d="M495 560V290C495 212 558 148 637 148C716 148 780 212 780 290V560"
          fill={isDark ? 'rgba(166,144,93,0.07)' : 'rgba(166,144,93,0.09)'}
          stroke={isDark ? 'rgba(196,173,116,0.22)' : 'rgba(166,144,93,0.28)'}
          strokeWidth="1.5"
        />

        {/* Scene-specific refined vector art */}
        {scene === 'echo' && (
          <g transform="translate(430, 145)">
            <rect
              x="0"
              y="0"
              width="270"
              height="185"
              rx="18"
              fill="rgba(30,53,43,0.88)"
              stroke="#A6905D"
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />
            <path
              d="M32 135 Q95 55 150 92 T238 62"
              fill="none"
              stroke="#C4AD74"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M28 112 C58 112 74 70 98 106 C122 142 138 64 168 104 C194 138 214 96 244 102"
              fill="none"
              stroke="#E0E7DE"
              strokeWidth="2"
              strokeOpacity="0.88"
            />
            <circle cx="135" cy="92" r="56" stroke="#E0E7DE" strokeOpacity="0.2" strokeDasharray="4 6" fill="none" />
          </g>
        )}

        {scene === 'cathlab' && (
          <g transform="translate(360, 120)">
            <circle cx="185" cy="175" r="142" stroke="#F5F3EC" strokeOpacity="0.16" strokeWidth="26" fill="none" />
            <circle cx="185" cy="175" r="110" stroke="#C4AD74" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="8 10" fill="none" />
            <path
              d="M90 185 H138 L156 125 L179 235 L200 158 L216 185 H278"
              fill="none"
              stroke="#F5F3EC"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="65" y="295" width="240" height="22" rx="11" fill="#F5F3EC" fillOpacity="0.14" />
          </g>
        )}

        {scene === 'holter' && (
          <g transform="translate(100, 165)">
            <rect
              x="0"
              y="0"
              width="600"
              height="160"
              rx="22"
              fill="rgba(250,249,244,0.66)"
              stroke="rgba(45,90,70,0.18)"
              strokeWidth="1.5"
            />
            {[30, 70, 110, 150].map((y) => (
              <line
                key={y}
                x1="28"
                y1={y}
                x2="572"
                y2={y}
                stroke="rgba(45,90,70,0.08)"
                strokeWidth="1"
              />
            ))}
            <path
              d="M36 92 H120 L138 66 L154 118 L174 36 L195 130 L214 82 L236 92 H330 L348 64 L365 118 L384 40 L404 128 L422 84 L444 92 H564"
              fill="none"
              stroke="#2D5A46"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {scene === 'consultation' && (
          <g transform="translate(465, 195)">
            <rect
              x="0"
              y="140"
              width="255"
              height="16"
              rx="8"
              fill="rgba(45,90,70,0.22)"
            />
            <rect
              x="25"
              y="156"
              width="14"
              height="120"
              rx="4"
              fill="rgba(45,90,70,0.18)"
            />
            <rect
              x="215"
              y="156"
              width="14"
              height="120"
              rx="4"
              fill="rgba(45,90,70,0.18)"
            />
            {/* Minimalist plant & vessel */}
            <path
              d="M78 140 C78 96 62 64 42 42 C68 50 86 78 90 140"
              fill="rgba(45,90,70,0.26)"
            />
            <path
              d="M92 140 C94 88 112 52 136 32 C122 68 106 96 102 140"
              fill="rgba(79,125,102,0.34)"
            />
            <rect x="68" y="106" width="44" height="34" rx="8" fill="#A6905D" fillOpacity="0.35" />
            {/* Desk lamp arc */}
            <path d="M180 140 V74 Q180 54 158 54" fill="none" stroke="#1E352B" strokeWidth="3" strokeOpacity="0.36" />
            <circle cx="152" cy="58" r="14" fill="#FAF9F4" fillOpacity="0.7" />
          </g>
        )}

        {scene === 'recovery' && (
          <g transform="translate(425, 165)">
            <rect x="0" y="145" width="290" height="72" rx="18" fill="rgba(250,249,244,0.82)" stroke="rgba(45,90,70,0.18)" strokeWidth="1.5" />
            <rect x="18" y="118" width="90" height="38" rx="12" fill="rgba(224,231,222,0.9)" />
            <path d="M0 176 H290" stroke="rgba(166,144,93,0.4)" strokeWidth="3" />
            {/* Courtyard window blinds */}
            <rect x="35" y="-58" width="220" height="145" rx="16" fill="rgba(224,231,222,0.45)" stroke="rgba(45,90,70,0.16)" strokeWidth="1.5" />
            <path d="M85 87 C85 32 108 0 135 -18" fill="none" stroke="#2D5A46" strokeOpacity="0.26" strokeWidth="4" strokeLinecap="round" />
            <path d="M145 87 C145 40 165 14 195 -8" fill="none" stroke="#4F7D66" strokeOpacity="0.32" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {/* Calm baseline ECG pulse running across lower third */}
        <path
          d="M0 448 H215 L236 420 L254 476 L276 382 L298 494 L318 440 L338 448 H535 L556 424 L574 472 L592 396 L612 486 L630 442 L650 448 H800"
          fill="none"
          stroke={isDark ? 'rgba(196,173,116,0.42)' : 'rgba(45,90,70,0.22)'}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Botanical eucalyptus branch silhouette */}
        <g opacity={isDark ? '0.18' : '0.26'} stroke={cfg.arch} fill={cfg.arch}>
          <path d="M52 545 C84 440 105 330 142 205" fill="none" strokeWidth="2.2" />
          <ellipse cx="96" cy="390" rx="22" ry="10" transform="rotate(-38 96 390)" />
          <ellipse cx="118" cy="330" rx="20" ry="9" transform="rotate(32 118 330)" />
          <ellipse cx="110" cy="272" rx="19" ry="9" transform="rotate(-42 110 272)" />
          <ellipse cx="136" cy="242" rx="17" ry="8" transform="rotate(28 136 242)" />
          <ellipse cx="75" cy="442" rx="20" ry="9" transform="rotate(30 75 442)" />
        </g>

        {/* Soft antique gold horizon ring */}
        <circle
          cx="660"
          cy="112"
          r="52"
          fill="none"
          stroke={cfg.accent}
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
      </svg>

      {/* Subtle architectural corner badge */}
      {!compact && scene !== 'hero' ? (
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] ${
                isDark
                  ? 'border-cream/20 bg-cream/10 text-cream'
                  : 'border-moss bg-alabaster/80 text-eucalyptus'
              }`}
            >
              <Sparkles className="h-3 w-3 text-gold" />
              {cfg.tag}
            </span>
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                isDark
                  ? 'border-cream/20 bg-cream/10 text-cream'
                  : 'border-moss bg-alabaster/85 text-eucalyptus'
              }`}
            >
              <Icon className="h-4.5 w-4.5" strokeWidth={1.65} />
            </div>
          </div>

          <div
            className={`max-w-xs rounded-2xl border p-3.5 backdrop-blur-sm ${
              isDark
                ? 'border-cream/15 bg-forest-deep/65 text-cream'
                : 'border-moss/80 bg-alabaster/85 text-pine'
            }`}
          >
            <p className="font-display text-lg font-semibold leading-snug">{cfg.title}</p>
            <p
              className={`mt-0.5 text-[11.5px] ${
                isDark ? 'text-cream/75' : 'text-slate-green'
              }`}
            >
              Aarogya Heart &amp; Vascular Centre
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
};

interface DoctorPortraitCardProps {
  initials: string;
  name: string;
  badge: string;
  toneIndex: number;
  className?: string;
}

/**
 * Refined studio portrait medallion in calm botanical tones — looks intentional and editorial.
 */
export const DoctorPortraitArtwork: React.FC<DoctorPortraitCardProps> = ({
  initials,
  name,
  badge,
  toneIndex,
  className = '',
}) => {
  const tones = [
    'from-[#DFE7DC] via-[#EAECE2] to-[#CFDACA]',
    'from-[#E8E5D7] via-[#F2EFE6] to-[#DDD8C5]',
    'from-[#D6E0D6] via-[#E6ECE3] to-[#C8D6CA]',
    'from-[#E4E7DC] via-[#F1EFE7] to-[#D6DDD0]',
  ];
  const bgTone = tones[toneIndex % tones.length];

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${bgTone} ${className}`}
      role="img"
      aria-label={`Portrait placeholder for ${name}`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 320 320"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="160" cy="145" r="98" fill="rgba(250,249,244,0.48)" stroke="rgba(45,90,70,0.14)" strokeWidth="1.2" />
        <circle cx="160" cy="145" r="118" fill="none" stroke="rgba(166,144,93,0.22)" strokeWidth="1" strokeDasharray="4 6" />
        {/* Stylized shoulders silhouette behind monogram */}
        <path
          d="M84 320 C84 252 118 228 160 228 C202 228 236 252 236 320"
          fill="rgba(30,53,43,0.08)"
        />
        <path
          d="M42 292 H112 L126 270 L138 302 L152 250 L166 306 L178 282 L190 292 H278"
          fill="none"
          stroke="rgba(45,90,70,0.16)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-eucalyptus/25 bg-alabaster/90 shadow-[var(--shadow-card)]">
          <span className="font-display text-4xl font-semibold tracking-tight text-forest">
            {initials}
          </span>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-moss bg-alabaster/90 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-eucalyptus">
          <Award className="h-3 w-3 text-gold" />
          {badge}
        </span>
      </div>
    </div>
  );
};
