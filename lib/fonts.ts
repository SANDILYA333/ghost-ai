import { Geist, Geist_Mono } from "next/font/google";

/**
 * Shared font loaders — exposed as CSS variables on the consuming layout's
 * <html> element. `Geist Sans` drives UI text, `Geist Mono` is reserved
 * for code/mono contexts. Both subsets are `latin` only.
 */
export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
