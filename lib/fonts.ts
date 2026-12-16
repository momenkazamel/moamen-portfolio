import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";

// Archivo carries both body and display (display uses its condensed width
// axis, see .font-display). Plex Mono is for labels and timecode; Plex Sans
// Arabic for Arabic lines.
export const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-body", display: "swap" });
export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});
// Not preloaded: English pages barely use it, and Arabic pages request it as
// soon as the CSS is read.
export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});

export const fontVariables = `${archivo.variable} ${plexMono.variable} ${plexArabic.variable}`;
