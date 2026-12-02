"use client";

import Image from "next/image";
import type { RefObject } from "react";
import { siteConfig } from "@/config/site";

interface ScrollCanProps {
  canWrapperRef: RefObject<HTMLDivElement | null>;
  canFloatRef: RefObject<HTMLDivElement | null>;
  canFillRef: RefObject<HTMLDivElement | null>;
  canShadowRef: RefObject<HTMLDivElement | null>;
}

/**
 * Hero product can with:
 * 1) Outer scrubbed transform wrapper (`x`, `y`, `rotation`, `scale`)
 * 2) Inner ambient gentle float wrapper (`y` sine loop)
 * 3) Masked yellow liquid-fill layer (`canFillRef`) that rises from bottom-up in Scene 3
 * 4) Soft ground shadow (`canShadowRef`) anchored directly underneath the upright can
 */
export function ScrollCan({
  canWrapperRef,
  canFloatRef,
  canFillRef,
  canShadowRef,
}: ScrollCanProps) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2">
      <div ref={canWrapperRef} className="gpu-layer">
        {/* Ambient floating container */}
        <div
          ref={canFloatRef}
          className="gpu-layer relative w-[176px] h-[322px] sm:w-[232px] sm:h-[425px] lg:w-[272px] lg:h-[498px] xl:w-[300px] xl:h-[550px]"
        >
          {/* Subtle ambient drop shadow in Scene 1/2 + rich grounded shadow in Scene 3/4 */}
          <div
            ref={canShadowRef}
            aria-hidden="true"
            className="gpu-layer absolute left-[11%] -bottom-4 sm:-bottom-5 w-[78%] h-7 sm:h-9 rounded-full bg-black/25 blur-xl"
          />

        {/* Crisp transparent-background product PNG */}
        <Image
          src={siteConfig.assets.can}
          alt={`${siteConfig.flavourName} ${siteConfig.brandName} 330ml can`}
          fill
          sizes="(max-width: 640px) 176px, (max-width: 1024px) 232px, 300px"
          priority
          className="object-contain select-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.12)]"
        />

        {/* Scene 3 bottom-up liquid fill illusion masked strictly to the can silhouette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{
            maskImage: `url(${siteConfig.assets.can})`,
            WebkitMaskImage: `url(${siteConfig.assets.can})`,
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        >
          <div
            ref={canFillRef}
            className="gpu-layer absolute inset-x-[-20%] top-0 h-[125%] flex flex-col"
          >
            <svg
              viewBox="0 0 600 90"
              preserveAspectRatio="none"
              className="w-full h-10 shrink-0 -mb-[1px]"
            >
              <path
                fill="var(--color-primary)"
                fillOpacity="0.48"
                d="M0,44 C150,8 300,80 450,44 C525,26 565,28 600,44 L600,90 L0,90 Z"
              />
            </svg>
            <div
              className="w-full flex-1"
              style={{
                background:
                  "linear-gradient(180deg, rgba(249,208,16,0.48) 0%, rgba(249,208,16,0.68) 100%)",
              }}
            />
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
