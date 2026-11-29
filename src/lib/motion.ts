export const easeOut = [0.22, 1, 0.36, 1] as const;

export const fadeInUp = {
  // Prefer transform so the GPU can composite without layout/paint work.
  hidden: { opacity: 0, transform: "translate3d(0, 24px, 0)" },
  visible: { opacity: 1, transform: "translate3d(0, 0, 0)" },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const defaultViewport = { once: true, margin: "-60px" as const };

export const defaultTransition = {
  duration: 0.55,
  ease: easeOut,
};
