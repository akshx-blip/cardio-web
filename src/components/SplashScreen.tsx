import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO } from '../data/cardiologyData';

interface SplashScreenProps {
  visible: boolean;
  onDismiss: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ visible, onDismiss }) => {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(onDismiss, 1550);
    return () => window.clearTimeout(timer);
  }, [visible, onDismiss]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={onDismiss}
          role="dialog"
          aria-label="Loading Aarogya Heart & Vascular Centre"
          className="fixed inset-0 z-[80] flex cursor-pointer flex-col items-center justify-center bg-cream px-6 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <BrandLogo variant="dark" size="lg" showSubtitle />

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="mt-6 h-[1.5px] w-40 origin-center rounded-full bg-gradient-to-r from-eucalyptus via-sage to-gold"
            />

            <p className="mt-5 max-w-md text-xs font-medium tracking-[0.06em] text-slate-green sm:text-[13px]">
              {CLINIC_INFO.subtitle}
            </p>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDismiss();
              }}
              className="mt-8 rounded-full border border-moss bg-alabaster px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-slate-green transition hover:border-eucalyptus hover:text-pine"
            >
              Skip intro
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
