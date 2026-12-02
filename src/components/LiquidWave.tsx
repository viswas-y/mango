"use client";

import type { RefObject } from "react";

interface LiquidWaveProps {
  waveRiseRef: RefObject<HTMLDivElement | null>;
  waveLoopRef: RefObject<SVGSVGElement | null>;
  bubbleRef: RefObject<HTMLDivElement | null>;
}

/**
 * Full-width rising yellow SVG liquid wave (behind the can) + floating yellow bubble.
 * Vertical rise is scrubbed by ScrollTrigger (`waveRiseRef`); horizontal ripple loops infinitely (`waveLoopRef`).
 */
export function LiquidWave({ waveRiseRef, waveLoopRef, bubbleRef }: LiquidWaveProps) {
  return (
    <>
      {/* Rising liquid curtain behind the can (z-10) */}
      <div
        ref={waveRiseRef}
        aria-hidden="true"
        className="gpu-layer pointer-events-none absolute inset-x-0 top-0 z-10 h-[135%] flex flex-col"
      >
        {/* Seamless 2-period SVG wave crest that loops horizontally */}
        <div className="relative w-full h-[140px] sm:h-[190px] overflow-hidden shrink-0 -mb-[2px]">
          <svg
            ref={waveLoopRef}
            viewBox="0 0 2880 180"
            preserveAspectRatio="none"
            className="gpu-layer block w-[200%] h-full"
          >
            <path
              fill="var(--color-primary)"
              d="M0,92 C240,18 480,18 720,92 C960,166 1200,166 1440,92 C1680,18 1920,18 2160,92 C2400,166 2640,166 2880,92 L2880,180 L0,180 Z"
            />
          </svg>
        </div>

        {/* Solid yellow fill beneath the wave crest */}
        <div className="w-full flex-1 bg-[var(--color-primary)]" />
      </div>

      {/* Small floating yellow bubble that rises beside the can in Scene 3 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
      >
        <div ref={bubbleRef} className="gpu-layer">
          <div
            className="w-14 h-14 sm:w-20 sm:h-20 rounded-full opacity-90"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, rgba(255, 245, 175, 0.95) 0%, var(--color-primary-light) 55%, var(--color-primary) 100%)",
              boxShadow: "0 10px 26px rgba(249, 208, 16, 0.35)",
            }}
          />
        </div>
      </div>
    </>
  );
}
