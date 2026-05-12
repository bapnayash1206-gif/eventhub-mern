// Framer Motion animation variants for EventHub
// Using the 'motion' package (v12) which is already installed

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
};

export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] } },
};

export const slideInLeft = {
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export const slideInRight = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export const cardHover = {
  rest: { scale: 1, boxShadow: '0 0 0 rgba(99, 102, 241, 0)' },
  hover: {
    scale: 1.02,
    boxShadow: '0 8px 30px rgba(99, 102, 241, 0.12)',
    transition: { duration: 0.25, ease: 'easeOut' },
  },
};

export const successPulse = {
  initial: { scale: 0.8, opacity: 0 },
  animate: {
    scale: [0.8, 1.15, 1],
    opacity: [0, 1, 1],
    transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
  },
};

export const badgeUnlock = {
  initial: { scale: 0, rotate: -20 },
  animate: {
    scale: [0, 1.2, 1],
    rotate: [-20, 5, 0],
    transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
  },
};

export const counterVariant = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.2 } },
};

export const listItem = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, x: 20, transition: { duration: 0.2 } },
};

export const modalSpring = {
  initial: { opacity: 0, scale: 0.95, y: 10 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', damping: 25, stiffness: 300 } },
  exit: { opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.15 } },
};
