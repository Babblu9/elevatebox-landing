import { Geist, Geist_Mono } from "next/font/google";

/* Site font (owner, 4 Dec 2026): Geist for text, Geist Mono for small uppercase labels, the free stand-in
   for Arcfront's Saans + Construct Mono. File and export names kept from the Lexend days so imports don't move.
   ponytail: swap Geist for licensed Saans files via next/font/local here if the licence is bought. */
export const lexend = Geist({ subsets: ["latin"], variable: "--font-lexend", display: "swap" });
export const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
export const LEXEND = `${lexend.variable} [--font-sans:var(--font-lexend)] [--font-display:var(--font-lexend)] font-sans`;
