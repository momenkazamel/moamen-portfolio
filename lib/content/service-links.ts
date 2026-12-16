/** Short names for menus and cards. Kept apart from services.ts so client components stay light. */
export const SERVICE_LINKS: { slug: string; en: string; ar?: string }[] = [
  { slug: "video-editing", en: "Video editing", ar: "مونتاج الفيديو" },
  // English only: in Arabic the general video editing page already covers it.
  { slug: "arabic-video-editing", en: "Arabic video editing" },
  { slug: "youtube-video-editing", en: "YouTube editing", ar: "مونتاج يوتيوب" },
  { slug: "short-form-video-editing", en: "Reels & short-form", ar: "مونتاج الريلز" },
  { slug: "real-estate-video-editing", en: "Real estate video", ar: "مونتاج عقاري" },
  { slug: "documentary-video-production", en: "Documentary", ar: "إنتاج وثائقي" },
  { slug: "ai-video-production", en: "AI video & film", ar: "فيديو وأفلام AI" },
  { slug: "commercial-video-production", en: "Commercials & ads", ar: "إعلانات" },
  { slug: "motion-graphics", en: "Motion graphics", ar: "موشن جرافيك" },
];
