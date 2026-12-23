import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

/**
 * Refined botanical-cardiac monogram combining a leaf silhouette with a calm pulse wave.
 * Strictly avoids pure white — uses Cream (#F5F3EC), Eucalyptus (#2D5A46), and Gold (#A6905D).
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  size = 'md',
  showSubtitle = false,
}) => {
  const iconSizes = {
    sm: 'h-9 w-9',
    md: 'h-10 w-10',
    lg: 'h-14 w-14',
  };

  const titleClasses =
    variant === 'light'
      ? 'text-cream'
      : 'text-pine';

  const subtitleClasses =
    variant === 'light'
      ? 'text-cream/75'
      : 'text-slate-green';

  const badgeBg =
    variant === 'light'
      ? 'bg-cream/10 border-cream/25'
      : 'bg-celadon border-moss';

  const strokePrimary = variant === 'light' ? '#F5F3EC' : '#2D5A46';
  const strokeAccent = '#A6905D';

  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className={`${iconSizes[size]} ${badgeBg} relative flex shrink-0 items-center justify-center rounded-full border`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="h-[68%] w-[68%]" fill="none">
          <path
            d="M20 33.5C20 33.5 7 25.5 7 15.6C7 10.6 10.9 7 15.4 7C17.9 7 19.3 8.2 20 9.6C20.7 8.2 22.1 7 24.6 7C29.1 7 33 10.6 33 15.6C33 25.5 20 33.5 20 33.5Z"
            stroke={strokePrimary}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 20H15.2L17.4 15.2L20.3 24.4L22.6 18L24.3 20H28.5"
            stroke={strokeAccent}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display font-semibold tracking-tight ${
            size === 'lg' ? 'text-2xl sm:text-3xl' : size === 'md' ? 'text-[1.22rem] sm:text-[1.35rem]' : 'text-lg'
          } ${titleClasses}`}
        >
          Aarogya Heart
        </span>
        {showSubtitle ? (
          <span className={`text-[10.5px] font-medium uppercase tracking-[0.16em] ${subtitleClasses}`}>
            &amp; Vascular Centre
          </span>
        ) : null}
      </div>
    </div>
  );
};
