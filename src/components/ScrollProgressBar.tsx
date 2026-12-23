import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Fixed 3px scroll progress bar pinned to the very top edge above the sticky navbar.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        className="h-full w-full origin-left"
        style={{
          scaleX,
          background:
            'linear-gradient(90deg, #2D5A46 0%, #4F7D66 55%, #A6905D 100%)',
        }}
      />
    </div>
  );
};
