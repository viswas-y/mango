"use client";

import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/config/site";

interface NavbarProps {
  isYellowTheme: boolean;
  onNavigate?: (target: "top" | "flavour" | "details") => void;
}

/**
 * Top navigation bar inside the pinned hero stage.
 * Adapts icon contrast smoothly when the yellow wave fills the viewport.
 */
export function Navbar({ isYellowTheme, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (target: "top" | "flavour" | "details") => {
    setMenuOpen(false);
    onNavigate?.(target);
  };

  return (
    <header className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 sm:px-10 sm:py-7 lg:px-14 lg:py-8 pointer-events-none">
      {/* Top-left brand logo */}
      <button
        type="button"
        onClick={() => handleNavClick("top")}
        aria-label={`${siteConfig.brandName} home`}
        className="pointer-events-auto group flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink)] rounded-md p-1 transition-transform duration-200 hover:scale-105"
      >
        <div
          className={`relative w-7 h-7 sm:w-8 sm:h-8 transition-all duration-300 ${
            isYellowTheme ? "brightness-0" : "brightness-100"
          }`}
        >
          <Image
            src={siteConfig.assets.logo}
            alt={siteConfig.brandName}
            fill
            sizes="32px"
            priority
            className="object-contain"
          />
        </div>
      </button>

      {/* Top-right round menu/action button */}
      <div className="relative pointer-events-auto">
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.08)] transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink)] ${
            isYellowTheme
              ? "bg-white text-[var(--color-ink)]"
              : "bg-white text-[var(--color-ink)]"
          }`}
        >
          {/* Minimal asymmetric two-line menu icon matching the reference video */}
          <svg
            width="18"
            height="14"
            viewBox="0 0 18 14"
            fill="none"
            aria-hidden="true"
            className="transition-transform duration-200"
          >
            {menuOpen ? (
              <path
                d="M3 2L15 12M15 2L3 12"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            ) : (
              <>
                <line
                  x1="6"
                  y1="4.5"
                  x2="15.5"
                  y2="4.5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <line
                  x1="2.5"
                  y1="9.5"
                  x2="13.5"
                  y2="9.5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </>
            )}
          </svg>
        </button>

        {menuOpen && (
          <nav
            aria-label="Quick sections"
            className="absolute right-0 mt-3 w-44 rounded-2xl bg-white/95 backdrop-blur-md shadow-[0_14px_34px_rgba(0,0,0,0.12)] border border-black/5 py-2 text-sm font-medium text-[var(--color-ink)]"
          >
            <button
              type="button"
              onClick={() => handleNavClick("top")}
              className="w-full text-left px-4 py-2 hover:bg-black/5 transition-colors"
            >
              Intro
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("flavour")}
              className="w-full text-left px-4 py-2 hover:bg-black/5 transition-colors"
            >
              New Flavour
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("details")}
              className="w-full text-left px-4 py-2 hover:bg-black/5 transition-colors"
            >
              Craft &amp; Specs
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
