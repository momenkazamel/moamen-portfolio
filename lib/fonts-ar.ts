import { IBM_Plex_Sans_Arabic } from "next/font/google";

/** Same face as lib/fonts.ts, imported only by the Arabic layout so that /ar pages preload it. */
export const plexArabicPreloaded = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-plex-arabic-ar",
  display: "swap",
});
