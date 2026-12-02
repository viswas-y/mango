import type { Metadata } from "next";
import { Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import type { CSSProperties } from "react";
import { siteConfig } from "@/config/site";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.flavourName} JUICE — ${siteConfig.brandName}`,
  description: siteConfig.scene1.captionBody,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeVars = {
    "--color-primary": siteConfig.theme.primary,
    "--color-primary-light": siteConfig.theme.primaryLight,
    "--color-cream": siteConfig.theme.cream,
    "--color-ink": siteConfig.theme.ink,
    "--color-muted": siteConfig.theme.muted,
  } as CSSProperties;

  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${plusJakartaSans.variable}`}
      style={themeVars}
    >
      <body className="font-sans antialiased bg-[var(--color-cream)] text-[var(--color-ink)] selection:bg-[var(--color-primary)] selection:text-[var(--color-ink)]">
        {children}
      </body>
    </html>
  );
}
