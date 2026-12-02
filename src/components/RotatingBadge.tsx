"use client";

import { forwardRef } from "react";
import { siteConfig } from "@/config/site";

interface RotatingBadgeProps {
  isYellowTheme: boolean;
}

/**
 * Circular rotating text badge anchored bottom-right with a centered leaf mark.
 * Rotation is driven by GSAP in `useScrollTimeline` (and respects prefers-reduced-motion).
 */
export const RotatingBadge = forwardRef<HTMLDivElement, RotatingBadgeProps>(
  function RotatingBadge({ isYellowTheme }, ref) {
    return (
      <div
        className={`relative w-[78px] h-[78px] sm:w-[94px] sm:h-[94px] select-none transition-colors duration-300 ${
          isYellowTheme
            ? "text-[var(--color-ink)] opacity-85"
            : "text-[var(--color-ink)] opacity-45"
        }`}
        aria-label={siteConfig.badge.circularText}
      >
        {/* Slowly spinning circular text ring */}
        <div ref={ref} className="gpu-layer w-full h-full">
          <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
            <defs>
              <path
                id="mango-badge-circle-path"
                d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
              />
            </defs>
            <text
              fill="currentColor"
              fontSize="9.8"
              fontWeight="600"
              letterSpacing="3.4"
              className="uppercase font-sans"
            >
              <textPath href="#mango-badge-circle-path" startOffset="0%">
                {siteConfig.badge.circularText}
              </textPath>
            </text>
          </svg>
        </div>

        {/* Center leaf icon */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 sm:w-6 sm:h-6"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M19.5 4.5C13.2 4.5 7.4 7.7 5.4 13.7C4.8 15.5 4.8 17.2 5.3 18.6L3.6 20.3C3.2 20.7 3.2 21.3 3.6 21.7C4 22.1 4.6 22.1 5 21.7L6.7 20C8.1 20.5 9.8 20.5 11.6 19.9C17.6 17.9 20.8 12.1 20.8 5.8C20.8 5.1 20.2 4.5 19.5 4.5ZM10.8 17.6C9.5 18 8.4 18 7.6 17.7L14.5 10.8C14.9 10.4 14.9 9.8 14.5 9.4C14.1 9 13.5 9 13.1 9.4L6.2 16.3C5.9 15.5 5.9 14.4 6.3 13.1C7.9 8.4 12.6 6.1 17.7 6C17.6 11.1 15.3 15.8 10.8 17.6Z" />
          </svg>
        </div>
      </div>
    );
  }
);
