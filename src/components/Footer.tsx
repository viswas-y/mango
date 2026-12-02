"use client";

import type { RefObject } from "react";
import { siteConfig } from "@/config/site";
import { RotatingBadge } from "./RotatingBadge";

interface FooterProps {
  isYellowTheme: boolean;
  badgeSpinRef: RefObject<HTMLDivElement | null>;
}

/**
 * Bottom HUD bar inside the pinned hero stage:
 * - Bottom-left: brand handle / social label + two small outline social icons
 * - Bottom-right: circular rotating badge with centered leaf icon
 */
export function Footer({ isYellowTheme, badgeSpinRef }: FooterProps) {
  return (
    <footer className="absolute inset-x-0 bottom-0 z-40 flex items-end justify-between px-6 py-5 sm:px-10 sm:py-7 lg:px-14 lg:py-8 pointer-events-none">
      {/* Bottom-left brand handle & social icons */}
      <div
        className={`pointer-events-auto flex items-center gap-3 transition-colors duration-300 ${
          isYellowTheme ? "text-[var(--color-ink)]" : "text-[var(--color-ink)]"
        }`}
      >
        <span className="text-[11px] sm:text-xs font-semibold tracking-tight">
          {siteConfig.brandHandle}
        </span>

        <div className="flex items-center gap-1.5">
          {siteConfig.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className={`w-6 h-6 rounded-md flex items-center justify-center transition-all duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink)] ${
                isYellowTheme
                  ? "text-[var(--color-ink)] hover:bg-black/10"
                  : "text-[var(--color-ink)] hover:bg-black/5"
              }`}
            >
              {social.icon === "instagram" ? (
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="4" />
                  <path d="M15 8h-2a2 2 0 0 0-2 2v11" />
                  <path d="M9.5 13.5H15" />
                </svg>
              )}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom-right rotating circular badge */}
      <div className="pointer-events-auto">
        <RotatingBadge ref={badgeSpinRef} isYellowTheme={isYellowTheme} />
      </div>
    </footer>
  );
}
