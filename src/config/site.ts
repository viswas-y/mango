export interface SocialLink {
  label: string;
  href: string;
  icon: "instagram" | "facebook";
}

export interface SiteConfig {
  brandName: string;
  flavourName: string;
  brandHandle: string;
  theme: {
    primary: string;
    primaryLight: string;
    cream: string;
    ink: string;
    muted: string;
  };
  assets: {
    can: string;
    logo: string;
  };
  scene1: {
    headlineLines: string[];
    ctaLabel: string;
    captionTitle: string;
    captionBody: string;
  };
  scene2: {
    heading: string;
    subheading: string;
    body: string;
  };
  scene4: {
    leftWord: string;
    rightWord: string;
  };
  badge: {
    circularText: string;
  };
  socialLabel: string;
  socials: SocialLink[];
  nextSection: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: { label: string; value: string }[];
  };
}

/**
 * Single source of truth for copy, branding, assets, and theme colours.
 * Swap `theme` values or `flavourName` / `assets` here to adapt to any fruit flavour.
 */
export const siteConfig: SiteConfig = {
  brandName: "SOLMANGO",
  flavourName: "MANGO",
  brandHandle: "Social media",
  theme: {
    primary: "#F9D010",
    primaryLight: "#FBE156",
    cream: "#F5F3E6",
    ink: "#141414",
    muted: "#5C5A50",
  },
  assets: {
    can: "/can.png",
    logo: "/logo.svg",
  },
  scene1: {
    headlineLines: ["MANGO", "JUICE."],
    ctaLabel: "Explore More",
    captionTitle: "Healthy and delicious.",
    captionBody: "Experience a fresh and fun twist to add to the taste.",
  },
  scene2: {
    heading: "NEW FLAVOUR",
    subheading: "100% Young green mango and smooth juice",
    body: "No matter where your day takes you—everyone deserves pure tropical refreshment. Choose a naturally vibrant boost crafted from sun-ripened mangoes with zero added sugar or preservatives.",
  },
  scene4: {
    leftWord: "FRESH",
    rightWord: "JUICE",
  },
  badge: {
    circularText: "100% PULPED MANGO • FRESH JUICE • ",
  },
  socialLabel: "Social media",
  socials: [
    { label: "Instagram", href: "#instagram", icon: "instagram" },
    { label: "Facebook", href: "#facebook", icon: "facebook" },
  ],
  nextSection: {
    eyebrow: "PURE TROPICAL CRAFT",
    title: "SUN-RIPENED IN EVERY DROP.",
    description:
      "Cold-pressed from hand-harvested mangoes and sealed in recyclable 330 ml aluminium cans to lock in bright aroma, silky texture, and natural vitamins.",
    highlights: [
      { label: "FRUIT CONTENT", value: "100% PURE PULP" },
      { label: "ADDED SUGAR", value: "0G PRESERVATIVE FREE" },
      { label: "SERVING SIZE", value: "330 ML CHILLED CAN" },
    ],
  },
};

/**
 * Named GSAP ScrollTrigger timeline constants (progress 0 -> 1 across 400vh).
 * Tweak start/duration values here to adjust pacing without touching component code.
 */
export const TIMELINE_TIMINGS = {
  // Pinned scroll distance multiplier (400vh desktop, reduced on mobile)
  scrollLengthDesktopVh: 400,
  scrollLengthMobileVh: 260,
  scrubSmoothness: 0.85,

  // Intro mask reveal on initial page load (seconds)
  introLineDuration: 0.75,
  introLineStagger: 0.14,
  introExtrasDelay: 0.35,

  // Continuous ambient loops (seconds)
  canFloatDuration: 2.6,
  canFloatDistancePx: 10,
  badgeSpinDuration: 18,
  waveLoopDuration: 5.5,

  // Can poses (matching reference video angles)
  canScene1RotateDeg: -15,
  canScene2RotateDeg: 20,
  canScene4RotateDeg: 0,
  canScene2Scale: 1.1,
  canScene4Scale: 1.0,

  // Scene 2 (0.00 -> 0.35)
  s1ExitStart: 0.0,
  s1ExitDuration: 0.16,
  canToLeftStart: 0.0,
  canToLeftDuration: 0.33,
  s2EnterStart: 0.16,
  s2EnterDuration: 0.18,

  // Scene 3 (0.35 -> 0.70)
  canToCenterStart: 0.35,
  canToCenterDuration: 0.28,
  waveRiseStart: 0.35,
  waveRiseDuration: 0.35,
  canFillStart: 0.39,
  canFillDuration: 0.24,
  s2ExitStart: 0.44,
  s2ExitDuration: 0.16,
  bubbleEnterStart: 0.4,
  bubbleDuration: 0.26,
  shadowEnterStart: 0.46,
  shadowDuration: 0.18,

  // Scene 4 (0.70 -> 1.00)
  bgSolidYellowAt: 0.69,
  circleScaleStart: 0.68,
  circleScaleDuration: 0.2,
  splitWordsStart: 0.7,
  splitWordsDuration: 0.22,
  themeFlipAt: 0.66,
} as const;
