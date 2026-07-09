// Shared Framer Motion variants and transitions.
// Centralizing these keeps entrance, stagger, and hover motion consistent
// across the whole dashboard.

// Snappy premium spring used for hover/tap micro-interactions.
export const springSnappy = { type: 'spring', stiffness: 400, damping: 26 };

// Softer spring used for entrance reveals.
export const springSoft = { type: 'spring', stiffness: 120, damping: 18, mass: 0.6 };

// Standard scroll-triggered viewport config: animate once, a little before
// the element is fully on screen.
export const viewportOnce = { once: true, amount: 0.25, margin: '0px 0px -60px 0px' };

// Container that staggers its children into view.
export const staggerContainer = (stagger = 0.08, delayChildren = 0.05) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

// Child fade + rise, meant to be used inside a staggerContainer.
export const fadeUpItem = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: springSoft,
  },
};

// Child scale + fade, nice for cards and badges.
export const scaleInItem = {
  hidden: { opacity: 0, scale: 0.9, y: 16 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: springSoft,
  },
};

// Slide in from the side, used for panel sections.
export const slideInItem = (from = 'left', distance = 40) => ({
  hidden: {
    opacity: 0,
    x: from === 'left' ? -distance : distance,
    filter: 'blur(6px)',
  },
  show: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: springSoft,
  },
});

// Small pop used for tiny grid cells (heatmap).
export const popItem = {
  hidden: { opacity: 0, scale: 0 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 500, damping: 24 },
  },
};

// Reusable hover lift for interactive cards.
export const hoverLift = {
  y: -6,
  scale: 1.015,
  boxShadow: '0 22px 40px -18px rgba(15, 23, 42, 0.35)',
  transition: springSnappy,
};
