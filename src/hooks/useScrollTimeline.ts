"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { TIMELINE_TIMINGS } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export type ScrollTarget = "top" | "flavour" | "details";

/**
 * Central hook orchestrating Lenis smooth scroll, intro mask reveal,
 * continuous ambient loops, and the 400vh scrubbed GSAP ScrollTrigger timeline.
 */
export function useScrollTimeline() {
  const triggerRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const nextSectionRef = useRef<HTMLElement | null>(null);

  // Scene 1 elements
  const s1LeftRef = useRef<HTMLDivElement | null>(null);
  const s1CtaRef = useRef<HTMLDivElement | null>(null);
  const s1CaptionRef = useRef<HTMLDivElement | null>(null);
  const introLineRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Scene 2 elements
  const s2BlockRef = useRef<HTMLDivElement | null>(null);

  // Can & liquid elements
  const canWrapperRef = useRef<HTMLDivElement | null>(null);
  const canFloatRef = useRef<HTMLDivElement | null>(null);
  const canFillRef = useRef<HTMLDivElement | null>(null);
  const canShadowRef = useRef<HTMLDivElement | null>(null);
  const waveRiseRef = useRef<HTMLDivElement | null>(null);
  const waveLoopRef = useRef<SVGSVGElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);

  // Scene 4 & HUD elements
  const circleRef = useRef<HTMLDivElement | null>(null);
  const s4LeftWordRef = useRef<HTMLSpanElement | null>(null);
  const s4RightWordRef = useRef<HTMLSpanElement | null>(null);
  const badgeSpinRef = useRef<HTMLDivElement | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [isYellowTheme, setIsYellowTheme] = useState(false);

  const setIntroLineRef = useCallback(
    (index: number) => (el: HTMLSpanElement | null) => {
      introLineRefs.current[index] = el;
    },
    []
  );

  const scrollToStage = useCallback((target: ScrollTarget) => {
    const lenis = lenisRef.current;
    const st = stRef.current;

    let y = 0;
    if (target === "flavour" && st) {
      // Scroll directly to Scene 2 peak (~30% of the pinned timeline)
      y = st.start + (st.end - st.start) * 0.3;
    } else if (target === "details" && nextSectionRef.current) {
      y = nextSectionRef.current.getBoundingClientRect().top + window.scrollY;
    }

    if (lenis) {
      lenis.scrollTo(y, { duration: 1.2 });
    } else {
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const triggerEl = triggerRef.current;
    const stageEl = stageRef.current;
    if (!triggerEl || !stageEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // 1. Initialize Lenis smooth scroll synced with GSAP ticker
    const lenis = new Lenis({
      lerp: prefersReducedMotion ? 1 : 0.1,
      smoothWheel: !prefersReducedMotion,
    });
    lenisRef.current = lenis;

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // 2. GSAP context + responsive matchMedia
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const validLines = introLineRefs.current.filter(
        (el): el is HTMLSpanElement => el !== null
      );

      // Page-load intro mask reveal
      if (prefersReducedMotion) {
        gsap.set(validLines, { yPercent: 0, opacity: 1 });
        gsap.set([s1CtaRef.current, s1CaptionRef.current], { y: 0, opacity: 1 });
      } else {
        gsap.fromTo(
          validLines,
          { yPercent: 112, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: TIMELINE_TIMINGS.introLineDuration,
            stagger: TIMELINE_TIMINGS.introLineStagger,
            ease: "power3.out",
          }
        );

        gsap.fromTo(
          [s1CtaRef.current, s1CaptionRef.current],
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: TIMELINE_TIMINGS.introExtrasDelay,
            ease: "power3.out",
          }
        );

        // Ambient gentle float on the can
        if (canFloatRef.current) {
          gsap.to(canFloatRef.current, {
            y: TIMELINE_TIMINGS.canFloatDistancePx,
            duration: TIMELINE_TIMINGS.canFloatDuration,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        // Slow spin on bottom-right circular badge
        if (badgeSpinRef.current) {
          gsap.to(badgeSpinRef.current, {
            rotation: 360,
            duration: TIMELINE_TIMINGS.badgeSpinDuration,
            repeat: -1,
            ease: "none",
          });
        }

        // Continuous horizontal ripple on the SVG wave crest
        if (waveLoopRef.current) {
          gsap.to(waveLoopRef.current, {
            xPercent: -50,
            duration: TIMELINE_TIMINGS.waveLoopDuration,
            repeat: -1,
            ease: "none",
          });
        }
      }

      const buildMasterTimeline = (isMobile: boolean) => {
        const W = stageEl.clientWidth || window.innerWidth;
        const H = stageEl.clientHeight || window.innerHeight;
        const scrollVh = isMobile
          ? TIMELINE_TIMINGS.scrollLengthMobileVh
          : TIMELINE_TIMINGS.scrollLengthDesktopVh;
        const pinDistance = () =>
          Math.round(((scrollVh - 100) / 100) * window.innerHeight);

        // Initial scrubbed state (Scene 1 at 0%)
        gsap.set(s1LeftRef.current, { y: 0, opacity: 1 });
        gsap.set(s1CaptionRef.current, { y: 0, opacity: 1 });
        gsap.set(s2BlockRef.current, { y: isMobile ? -H * 0.14 : 44, opacity: 0 });
        gsap.set(waveRiseRef.current, { yPercent: 105 });
        gsap.set(canFillRef.current, { yPercent: 105, opacity: 1 });
        gsap.set(canShadowRef.current, { opacity: 0.2, scale: 0.85 });
        gsap.set(bubbleRef.current, {
          opacity: 0,
          scale: 0.4,
          x: isMobile ? W * 0.24 : W * 0.14,
          y: isMobile ? H * 0.34 : H * 0.36,
        });
        gsap.set(circleRef.current, { scale: 0.18, opacity: 0 });
        gsap.set(s4LeftWordRef.current, { x: isMobile ? -56 : -120, opacity: 0 });
        gsap.set(s4RightWordRef.current, { x: isMobile ? 56 : 120, opacity: 0 });

        if (isMobile) {
          gsap.set(canWrapperRef.current, {
            x: 0,
            y: H * 0.19,
            rotation: -12,
            scale: 0.88,
          });
        } else {
          gsap.set(canWrapperRef.current, {
            x: W * 0.175,
            y: -H * 0.04,
            rotation: TIMELINE_TIMINGS.canScene1RotateDeg,
            scale: 1,
          });
        }

        let lastYellowState = false;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: triggerEl,
            start: "top top",
            end: () => `+=${pinDistance()}`,
            pin: true,
            pinSpacing: true,
            scrub: prefersReducedMotion ? 0 : TIMELINE_TIMINGS.scrubSmoothness,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              stRef.current = self;
            },
            onUpdate: (self) => {
              stRef.current = self;
              const nextYellow = self.progress >= TIMELINE_TIMINGS.themeFlipAt;
              if (nextYellow !== lastYellowState) {
                lastYellowState = nextYellow;
                setIsYellowTheme(nextYellow);
              }
            },
          },
        });

        stRef.current = tl.scrollTrigger ?? null;

        // ============================================================
        // SCENE 2: Transition to "NEW FLAVOUR" (0.00 -> 0.35)
        // ============================================================
        tl.to(
          s1LeftRef.current,
          {
            y: -70,
            opacity: 0,
            duration: TIMELINE_TIMINGS.s1ExitDuration,
            ease: "power2.inOut",
          },
          TIMELINE_TIMINGS.s1ExitStart
        );

        tl.to(
          s1CaptionRef.current,
          {
            y: -50,
            opacity: 0,
            duration: TIMELINE_TIMINGS.s1ExitDuration * 0.9,
            ease: "power2.inOut",
          },
          TIMELINE_TIMINGS.s1ExitStart
        );

        if (isMobile) {
          tl.to(
            canWrapperRef.current,
            {
              x: 0,
              y: H * 0.18,
              rotation: 16,
              scale: 0.96,
              duration: TIMELINE_TIMINGS.canToLeftDuration,
              ease: "power2.inOut",
            },
            TIMELINE_TIMINGS.canToLeftStart
          );
        } else {
          // Graceful midpoint arc through center-low before settling left
          tl.to(
            canWrapperRef.current,
            {
              x: -W * 0.02,
              y: H * 0.04,
              rotation: 2,
              scale: 1.05,
              duration: TIMELINE_TIMINGS.canToLeftDuration * 0.48,
              ease: "sine.inOut",
            },
            TIMELINE_TIMINGS.canToLeftStart
          ).to(
            canWrapperRef.current,
            {
              x: -W * 0.225,
              y: -H * 0.01,
              rotation: TIMELINE_TIMINGS.canScene2RotateDeg,
              scale: TIMELINE_TIMINGS.canScene2Scale,
              duration: TIMELINE_TIMINGS.canToLeftDuration * 0.52,
              ease: "power2.out",
            },
            TIMELINE_TIMINGS.canToLeftStart +
              TIMELINE_TIMINGS.canToLeftDuration * 0.48
          );
        }

        tl.to(
          s2BlockRef.current,
          {
            y: isMobile ? -H * 0.2 : 0,
            opacity: 1,
            duration: TIMELINE_TIMINGS.s2EnterDuration,
            ease: "power3.out",
          },
          TIMELINE_TIMINGS.s2EnterStart
        );

        // ============================================================
        // SCENE 3: Liquid wave rise & bottom-up can fill (0.35 -> 0.70)
        // ============================================================
        tl.to(
          canWrapperRef.current,
          {
            x: 0,
            y: isMobile ? H * 0.04 : 0,
            rotation: TIMELINE_TIMINGS.canScene4RotateDeg,
            scale: isMobile ? 0.9 : TIMELINE_TIMINGS.canScene4Scale,
            duration: TIMELINE_TIMINGS.canToCenterDuration,
            ease: "power2.inOut",
          },
          TIMELINE_TIMINGS.canToCenterStart
        );

        tl.to(
          waveRiseRef.current,
          {
            yPercent: -14,
            duration: TIMELINE_TIMINGS.waveRiseDuration,
            ease: "none",
          },
          TIMELINE_TIMINGS.waveRiseStart
        );

        tl.to(
          canFillRef.current,
          {
            yPercent: -10,
            duration: TIMELINE_TIMINGS.canFillDuration,
            ease: "power1.inOut",
          },
          TIMELINE_TIMINGS.canFillStart
        ).to(
          canFillRef.current,
          {
            opacity: 0,
            duration: 0.08,
            ease: "power1.out",
          },
          TIMELINE_TIMINGS.canFillStart + TIMELINE_TIMINGS.canFillDuration - 0.02
        );

        tl.to(
          s2BlockRef.current,
          {
            y: isMobile ? -H * 0.28 : -64,
            opacity: 0,
            duration: TIMELINE_TIMINGS.s2ExitDuration,
            ease: "power2.in",
          },
          TIMELINE_TIMINGS.s2ExitStart
        );

        // Small floating yellow bubble beside the can
        tl.to(
          bubbleRef.current,
          {
            opacity: 0.92,
            scale: 1,
            x: isMobile ? W * 0.22 : W * 0.115,
            y: isMobile ? H * 0.14 : H * 0.11,
            duration: TIMELINE_TIMINGS.bubbleDuration * 0.58,
            ease: "power2.out",
          },
          TIMELINE_TIMINGS.bubbleEnterStart
        ).to(
          bubbleRef.current,
          {
            opacity: 0,
            scale: 1.25,
            x: isMobile ? W * 0.25 : W * 0.14,
            y: isMobile ? H * 0.02 : -H * 0.03,
            duration: TIMELINE_TIMINGS.bubbleDuration * 0.42,
            ease: "power1.in",
          },
          TIMELINE_TIMINGS.bubbleEnterStart + TIMELINE_TIMINGS.bubbleDuration * 0.58
        );

        // Soft ground shadow settles under the centered can
        tl.to(
          canShadowRef.current,
          {
            opacity: 0.92,
            scale: 1,
            duration: TIMELINE_TIMINGS.shadowDuration,
            ease: "power2.out",
          },
          TIMELINE_TIMINGS.shadowEnterStart
        );

        // ============================================================
        // SCENE 4: Full yellow reveal & split text (0.70 -> 1.00)
        // ============================================================
        tl.to(
          circleRef.current,
          {
            scale: 1,
            opacity: 1,
            duration: TIMELINE_TIMINGS.circleScaleDuration,
            ease: "power2.out",
          },
          TIMELINE_TIMINGS.circleScaleStart
        );

        tl.to(
          s4LeftWordRef.current,
          {
            x: 0,
            opacity: 1,
            duration: TIMELINE_TIMINGS.splitWordsDuration,
            ease: "power3.out",
          },
          TIMELINE_TIMINGS.splitWordsStart
        );

        tl.to(
          s4RightWordRef.current,
          {
            x: 0,
            opacity: 1,
            duration: TIMELINE_TIMINGS.splitWordsDuration,
            ease: "power3.out",
          },
          TIMELINE_TIMINGS.splitWordsStart
        );

        // Anchor timeline end at exactly 1.00 for clean Scene 4 hold
        tl.set({}, {}, 1.0);
      };

      mm.add("(min-width: 768px)", () => {
        buildMasterTimeline(false);
      });

      mm.add("(max-width: 767px)", () => {
        buildMasterTimeline(true);
      });
    }, triggerEl);

    return () => {
      mm.revert();
      ctx.revert();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
      stRef.current = null;
    };
  }, []);

  return {
    triggerRef,
    stageRef,
    nextSectionRef,
    s1LeftRef,
    s1CtaRef,
    s1CaptionRef,
    setIntroLineRef,
    s2BlockRef,
    canWrapperRef,
    canFloatRef,
    canFillRef,
    canShadowRef,
    waveRiseRef,
    waveLoopRef,
    bubbleRef,
    circleRef,
    s4LeftWordRef,
    s4RightWordRef,
    badgeSpinRef,
    isYellowTheme,
    scrollToStage,
  };
}
