import React, { useEffect, useRef, useState } from 'react';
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
  y = 10,
  immediate = false,
  blur = false
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(immediate);

  useEffect(() => {
    if (immediate || isVisible) return;
    const el = ref.current;
    if (!el) return;

    const revealIfReached = () => {
      const rect = el.getBoundingClientRect();
      // Reveal if inside viewport, within 140px below fold, OR already scrolled past above fold
      if (rect.top <= window.innerHeight + 140) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfReached()) return;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 140) {
              setIsVisible(true);
              observer?.disconnect();
              break;
            }
          }
        },
        { rootMargin: '140px 0px 140px 0px', threshold: 0 }
      );
      observer.observe(el);
    }

    const onScrollOrResize = () => {
      if (revealIfReached()) {
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
        observer?.disconnect();
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [immediate, isVisible]);

  const hiddenState = blur
    ? { opacity: 0, y, filter: 'blur(3px)' }
    : { opacity: 0, y };

  const visibleState = blur
    ? { opacity: 1, y: 0, filter: 'blur(0px)' }
    : { opacity: 1, y: 0 };

  const transition = {
    duration: 0.32,
    delay: delay / 1000,
    ease: [0.22, 1, 0.36, 1] as const
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={immediate ? hiddenState : false}
      animate={isVisible ? visibleState : hiddenState}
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
  stepDelay = 34
}: RevealWordsProps) {
  const words = text.trim().split(/\s+/);

  return (
    <span className={className}>
      {words.map((word, idx) => {
        const hiddenState = { opacity: 0, y: 8 };
        const visibleState = { opacity: 1, y: 0 };
        const transition = {
          duration: 0.36,
          delay: (baseDelay + idx * stepDelay) / 1000,
          ease: [0.22, 1, 0.36, 1] as const
        };

        return (
          <React.Fragment key={`${word}-${idx}`}>
            <motion.span
              className="inline-block"
              initial={hiddenState}
              animate={visibleState}
              transition={transition}
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </span>
  );
}
