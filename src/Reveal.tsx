import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[2px] bg-[#1591DC] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
  blur?: boolean;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 26,
  immediate = false,
  blur = true
}: RevealProps) {
  const hiddenState = {
    opacity: 0,
    y,
    filter: blur ? 'blur(4px)' : 'blur(0px)'
  };

  const visibleState = {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)'
  };

  const transition = {
    duration: 0.65,
    delay: delay / 1000,
    ease: [0.22, 1, 0.36, 1] as const
  };

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={hiddenState}
        animate={visibleState}
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={hiddenState}
      whileInView={visibleState}
      viewport={{ once: true, amount: 0.12 }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}

interface RevealWordsProps {
  text: string;
  className?: string;
  baseDelay?: number;
  stepDelay?: number;
  immediate?: boolean;
}

export function RevealWords({
  text,
  className = '',
  baseDelay = 40,
  stepDelay = 34,
  immediate = true
}: RevealWordsProps) {
  const words = text.trim().split(/\s+/);

  return (
    <span className={className}>
      {words.map((word, idx) => {
        const hiddenState = { opacity: 0, y: 14, filter: 'blur(4px)' };
        const visibleState = { opacity: 1, y: 0, filter: 'blur(0px)' };
        const transition = {
          duration: 0.6,
          delay: (baseDelay + idx * stepDelay) / 1000,
          ease: [0.22, 1, 0.36, 1] as const
        };

        return (
          <React.Fragment key={`${word}-${idx}`}>
            {immediate ? (
              <motion.span
                className="inline-block"
                initial={hiddenState}
                animate={visibleState}
                transition={transition}
              >
                {word}
              </motion.span>
            ) : (
              <motion.span
                className="inline-block"
                initial={hiddenState}
                whileInView={visibleState}
                viewport={{ once: true, amount: 0.2 }}
                transition={transition}
              >
                {word}
              </motion.span>
            )}
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </span>
  );
}
