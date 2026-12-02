"use client";

import { siteConfig } from "@/config/site";
import { useScrollTimeline } from "@/hooks/useScrollTimeline";
import { Navbar } from "./Navbar";
import { ScrollCan } from "./ScrollCan";
import { LiquidWave } from "./LiquidWave";
import { Footer } from "./Footer";

interface HeroProps {
  /**
   * Optional showcase presentation mode: renders the landing page inside a rounded
   * desktop-browser card over a soft pastel blur (peach, mint, light blue).
   * Defaults to false.
   */
  showMockupFrame?: boolean;
}

/**
 * Scroll-driven 4-scene product hero pinned for ~400vh on desktop (260vh mobile).
 */
export function Hero({ showMockupFrame = false }: HeroProps) {
  const {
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
  } = useScrollTimeline();

  return (
    <div className="bg-[var(--color-cream)] text-[var(--color-ink)]">
      {/* Pinned 100vh stage (ScrollTrigger extends spacer to 400vh desktop / 260vh mobile) */}
      <section
        ref={triggerRef}
        aria-label={`${siteConfig.flavourName} ${siteConfig.brandName} interactive showcase`}
        className={`relative w-full h-screen overflow-hidden ${
          showMockupFrame
            ? "mockup-backdrop flex items-center justify-center p-4 sm:p-8 lg:p-12"
            : "bg-[var(--color-cream)]"
        }`}
      >
        {/* Main canvas (full-bleed by default, or rounded showcase card when showMockupFrame is true) */}
        <div
          ref={stageRef}
          className={`relative overflow-hidden bg-[var(--color-cream)] ${
            showMockupFrame
              ? "w-full max-w-[1240px] aspect-[16/10] max-h-[84vh] rounded-2xl shadow-[0_32px_90px_rgba(25,20,10,0.18)]"
              : "w-full h-full"
          }`}
        >
          {/* Scene 3 rising yellow liquid wave + floating bubble */}
          <LiquidWave
            waveRiseRef={waveRiseRef}
            waveLoopRef={waveLoopRef}
            bubbleRef={bubbleRef}
          />

          {/* Scene 4 lighter yellow halo circle behind the centered can */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-[15] -translate-x-1/2 -translate-y-1/2"
          >
            <div
              ref={circleRef}
              className="gpu-layer w-[260px] h-[260px] sm:w-[390px] sm:h-[390px] lg:w-[450px] lg:h-[450px] rounded-full bg-[var(--color-primary-light)]"
            />
          </div>

          {/* Top navigation */}
          <Navbar isYellowTheme={isYellowTheme} onNavigate={scrollToStage} />

          {/* ============================================================== */}
          {/* SCENE 1: Left headline + "Explore More" CTA                    */}
          {/* ============================================================== */}
          <div className="absolute z-20 left-6 top-20 sm:left-12 sm:top-1/2 sm:-translate-y-1/2 lg:left-[10%] xl:left-[12%] max-w-[90%] sm:max-w-[46%]">
            <div ref={s1LeftRef} className="gpu-layer">
              <h1 className="font-display uppercase text-[var(--color-ink)] text-[clamp(3.75rem,11vw,8.75rem)] leading-[0.88] tracking-[-0.01em]">
                {siteConfig.scene1.headlineLines.map((line, index) => (
                  <span key={line} className="block overflow-hidden pb-1">
                    <span
                      ref={setIntroLineRef(index)}
                      className="gpu-layer block"
                    >
                      {line}
                    </span>
                  </span>
                ))}
              </h1>

              <div ref={s1CtaRef} className="gpu-layer mt-4 sm:mt-6">
                <button
                  type="button"
                  onClick={() => scrollToStage("flavour")}
                  className="inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] px-6 py-2.5 sm:px-7 sm:py-3 text-xs sm:text-sm font-bold text-[var(--color-ink)] shadow-[0_6px_20px_rgba(249,208,16,0.3)] transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink)]"
                >
                  {siteConfig.scene1.ctaLabel}
                </button>
              </div>
            </div>
          </div>

          {/* SCENE 1: Right-center caption next to/below headline on mobile */}
          <div
            ref={s1CaptionRef}
            className="gpu-layer pointer-events-none absolute z-20 left-6 top-[16.5rem] sm:top-auto sm:bottom-[23%] sm:left-[50%] lg:left-[52%] max-w-[260px] sm:max-w-[270px]"
          >
            <p className="text-xs sm:text-[13px] font-bold text-[var(--color-ink)] leading-snug">
              {siteConfig.scene1.captionTitle}
            </p>
            <p className="mt-1.5 text-[11px] sm:text-[12px] text-[var(--color-muted)] leading-relaxed">
              {siteConfig.scene1.captionBody}
            </p>
          </div>

          {/* ============================================================== */}
          {/* SCENE 2: "NEW FLAVOUR" block on the right (top on mobile)      */}
          {/* ============================================================== */}
          <div className="pointer-events-none absolute z-20 left-6 right-6 top-1/2 -translate-y-1/2 sm:left-[51%] sm:right-10 lg:left-[52%] lg:right-[8%] max-w-[440px]">
            <div ref={s2BlockRef} className="gpu-layer">
              <h2 className="font-display uppercase text-[var(--color-ink)] text-[clamp(3.1rem,6.5vw,6.2rem)] leading-[0.9] tracking-[-0.01em]">
                {siteConfig.scene2.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base font-bold text-[var(--color-ink)] leading-snug max-w-[300px]">
                {siteConfig.scene2.subheading}
              </p>
              <p className="mt-3 text-xs sm:text-[13px] text-[var(--color-muted)] leading-relaxed max-w-[380px]">
                {siteConfig.scene2.body}
              </p>
            </div>
          </div>

          {/* ============================================================== */}
          {/* SCENE 4: Giant split words flanking the centered can           */}
          {/* ============================================================== */}
          <div
            aria-hidden="false"
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-between px-5 sm:px-12 lg:px-[10%] xl:px-[13%]"
          >
            <div className="overflow-hidden">
              <span
                ref={s4LeftWordRef}
                className="gpu-layer block font-display uppercase text-[var(--color-ink)] text-[clamp(2.9rem,8vw,7.25rem)] leading-none tracking-[-0.01em]"
              >
                {siteConfig.scene4.leftWord}
              </span>
            </div>
            <div className="overflow-hidden">
              <span
                ref={s4RightWordRef}
                className="gpu-layer block font-display uppercase text-[var(--color-ink)] text-[clamp(2.9rem,8vw,7.25rem)] leading-none tracking-[-0.01em]"
              >
                {siteConfig.scene4.rightWord}
              </span>
            </div>
          </div>

          {/* Hero Can (scrubbed across all 4 scenes) */}
          <ScrollCan
            canWrapperRef={canWrapperRef}
            canFloatRef={canFloatRef}
            canFillRef={canFillRef}
            canShadowRef={canShadowRef}
          />

          {/* Bottom HUD: social handle/icons + rotating circular badge */}
          <Footer isYellowTheme={isYellowTheme} badgeSpinRef={badgeSpinRef} />
        </div>
      </section>

      {/* ============================================================== */}
      {/* POST-HERO PLACEHOLDER SECTION (continues naturally after 400vh) */}
      {/* ============================================================== */}
      <section
        ref={nextSectionRef}
        className="relative bg-[var(--color-cream)] border-t border-black/10 px-6 py-20 sm:px-12 lg:px-20 lg:py-28"
      >
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-muted)]">
            {siteConfig.nextSection.eyebrow}
          </p>
          <h2 className="mt-3 font-display uppercase text-[clamp(2.8rem,6vw,5rem)] leading-[0.92] text-[var(--color-ink)]">
            {siteConfig.nextSection.title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--color-muted)]">
            {siteConfig.nextSection.description}
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {siteConfig.nextSection.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-black/10 bg-white/60 px-6 py-6"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-muted)]">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-2xl sm:text-3xl tracking-tight text-[var(--color-ink)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-8 text-xs text-[var(--color-muted)]">
            <span>
              &copy; {new Date().getFullYear()} {siteConfig.brandName}. Pure fruit craft.
            </span>
            <button
              type="button"
              onClick={() => scrollToStage("top")}
              className="rounded-full bg-[var(--color-primary)] px-5 py-2 font-bold text-[var(--color-ink)] transition-transform duration-200 hover:scale-105"
            >
              Back to top
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
