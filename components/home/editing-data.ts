export type EditFormat = "landscape" | "portrait";

/** Filter group on the work index. */
export type EditKind = "documentary" | "real-estate" | "course" | "reel";

export const EDIT_KINDS: { id: EditKind; label: string }[] = [
  { id: "documentary", label: "Documentaries" },
  { id: "real-estate", label: "Real estate & interiors" },
  { id: "course", label: "Courses" },
  { id: "reel", label: "Reels" },
];

export type EditProject = {
  title: string;
  category: string;
  year: string;
  /** One line on what the edit actually involved. */
  description: string;
  /** What Moamen did on it — shown as small uppercase tags. */
  roles: string[];
  /** 16:9 (YouTube, courses, ads) or 9:16 (Reels, TikTok, Shorts). Drives the card's aspect ratio and grid width. */
  format: EditFormat;
  /** Filter group on the work index (optional so AI films can share the type). */
  kind?: EditKind;
  /** Optional outside link shown in the player (e.g. the original Instagram post). */
  linkUrl?: string;
  linkLabel?: string;
  /** Light 8 s muted preview for hover / in-view play on the index cards. */
  previewSrc?: string;
  /** Length of the self-hosted excerpt, shown on the card as timecode (mm:ss). */
  runtime: string;
  /** Self-hosted, web-compressed cut under /public/videos/editing (H.264, faststart). */
  videoSrc: string;
  posterSrc: string;
};

// Edited work: client projects plus the studio's own series (AI scenes are
// stated in the description). Videos are self-hosted rather than embedded. They use
// preload="none" in the player, so nothing is downloaded until a visitor
// actually presses play.
export const editProjects: EditProject[] = [
  {
    title: "Real Estate Series · Sharjah",
    category: "ARABIC YOUTUBE SERIES",
    year: "2026",
    description:
      "A seafront launch in Sharjah for an Arabic real-estate host: on-location pieces to camera, live price graphics and a developer's launch night cut into one market story.",
    roles: ["Editing", "Motion Graphics", "Data Graphics", "Sound Design"],
    format: "landscape",
    runtime: "01:00",
    kind: "real-estate",
    videoSrc: "/videos/editing/realestate-sharjah.mp4",
    previewSrc: "/videos/editing/preview/realestate-sharjah.mp4",
    posterSrc: "/images/editing/realestate-sharjah.jpg",
  },
  {
    title: "Real Estate Series · Dubai",
    category: "ARABIC YOUTUBE SERIES",
    year: "2026",
    description:
      "The opening of a 17-minute episode about a new community in Dubai: traffic and city noise cut to sudden quiet, then the host on location with price, plan and map graphics.",
    roles: ["Editing", "Motion Graphics", "Data Graphics", "Sound Design"],
    format: "landscape",
    runtime: "01:00",
    kind: "real-estate",
    videoSrc: "/videos/editing/realestate-dubai-sanzen.mp4",
    previewSrc: "/videos/editing/preview/realestate-dubai-sanzen.mp4",
    posterSrc: "/images/editing/realestate-dubai-sanzen.jpg",
  },
  {
    title: "Hekayat Masr Zaman · The Train Ferry",
    category: "MK STUDIO SERIES · SHORT DOCUMENTARY",
    year: "2026",
    description:
      "The studio's own Arabic history series: how Egypt's first railway crossed the Nile on an iron ferry before there was a bridge. Written, cut and graded in-house; scenes are AI-generated, graphics hand-built.",
    roles: ["Script", "Editing", "Motion Graphics", "Sound Design"],
    format: "portrait",
    runtime: "01:00",
    kind: "documentary",
    videoSrc: "/videos/editing/hekayat-train-ferry.mp4",
    previewSrc: "/videos/editing/preview/hekayat-train-ferry.mp4",
    posterSrc: "/images/editing/hekayat-train-ferry.jpg",
  },
  {
    title: "Mum's Slipper · Concept Ad",
    category: "MK STUDIO · UNOFFICIAL CONCEPT AD",
    year: "2026",
    description:
      "An unofficial concept ad made for fun, not for Nike: the brand's sports-ad language applied to an Egyptian mother's slipper. AI-generated scenes, with type, timing and sound built by hand.",
    roles: ["Concept", "AI Direction", "Editing", "Sound Design"],
    format: "portrait",
    runtime: "00:24",
    kind: "reel",
    videoSrc: "/videos/editing/concept-ad-slipper.mp4",
    previewSrc: "/videos/editing/preview/concept-ad-slipper.mp4",
    posterSrc: "/images/editing/concept-ad-slipper.jpg",
  },
  {
    title: "Football Documentary · United Youth",
    category: "ENGLISH YOUTUBE DOCUMENTARY",
    year: "2026",
    description:
      "An 11-minute English documentary on Manchester United's academy: archive footage, animated quote cards and kinetic captions that land on every name.",
    roles: ["Editing", "Motion Graphics", "Archive", "Captions"],
    format: "landscape",
    runtime: "01:00",
    kind: "documentary",
    videoSrc: "/videos/editing/football-doc-united-youth.mp4",
    previewSrc: "/videos/editing/preview/football-doc-united-youth.mp4",
    posterSrc: "/images/editing/football-doc-united-youth.jpg",
  },
  {
    title: "Hekayat Masr Zaman · Khufu's Boat",
    category: "MK STUDIO SERIES · SHORT DOCUMENTARY",
    year: "2026",
    description:
      "How a boat found in 1,224 pieces crossed the road in one. Museum footage, AI-generated scenes and line-drawn diagrams, with a source behind every number.",
    roles: ["Script", "Editing", "Motion Graphics", "Sound Design"],
    format: "portrait",
    runtime: "01:08",
    kind: "documentary",
    videoSrc: "/videos/editing/hekayat-khufu-boat.mp4",
    previewSrc: "/videos/editing/preview/hekayat-khufu-boat.mp4",
    posterSrc: "/images/editing/hekayat-khufu-boat.jpg",
  },
  {
    title: "Hekayat Masr Zaman · The Gold Pound",
    category: "MK STUDIO SERIES · SHORT DOCUMENTARY",
    year: "2026",
    description:
      "From the studio's history series: Egypt's first banknote, a promise to pay in gold. Real 1899 archive scans set as printed cards between AI-generated scenes.",
    roles: ["Script", "Editing", "Motion Graphics", "Sound Design"],
    format: "portrait",
    runtime: "00:50",
    kind: "documentary",
    videoSrc: "/videos/editing/hekayat-gold-pound.mp4",
    previewSrc: "/videos/editing/preview/hekayat-gold-pound.mp4",
    posterSrc: "/images/editing/hekayat-gold-pound.jpg",
  },
  {
    title: "The Kitchen Triangle",
    category: "INTERIOR DESIGN · TIKTOK",
    year: "2026",
    description:
      "A 21-second reel for an interiors studio: the floor plan becomes the kitchen, and the path between cooking, washing and storage is drawn on top of it.",
    roles: ["Editing", "Motion Graphics", "Arabic Titles"],
    format: "portrait",
    runtime: "00:21",
    kind: "real-estate",
    videoSrc: "/videos/editing/zad-kitchen-triangle.mp4",
    previewSrc: "/videos/editing/preview/zad-kitchen-triangle.mp4",
    posterSrc: "/images/editing/zad-kitchen-triangle.jpg",
  },
  {
    title: "Real Estate Series · Abu Dhabi",
    category: "ARABIC YOUTUBE SERIES",
    year: "2026",
    description:
      "A 16-minute real-estate investigation for an Arabic YouTube host: on-location presenting, news-style archive, sales-figure graphics and drone B-roll cut into one market story.",
    roles: ["Editing", "Motion Graphics", "Data Graphics", "Sound Design"],
    format: "landscape",
    runtime: "01:00",
    kind: "real-estate",
    videoSrc: "/videos/editing/realestate-abu-dhabi.mp4",
    previewSrc: "/videos/editing/preview/realestate-abu-dhabi.mp4",
    posterSrc: "/images/editing/realestate-abu-dhabi.jpg",
  },
  {
    title: "Half-Moon Console",
    category: "INTERIOR DESIGN · TIKTOK",
    year: "2026",
    description:
      "A 15-second piece for an interiors studio: one lit half-moon mirror, paced to let the detail sell the room.",
    roles: ["Editing", "Color", "Sound Design"],
    format: "portrait",
    runtime: "00:15",
    kind: "real-estate",
    videoSrc: "/videos/editing/zad-halfmoon-console.mp4",
    previewSrc: "/videos/editing/preview/zad-halfmoon-console.mp4",
    posterSrc: "/images/editing/zad-halfmoon-console.jpg",
  },
  {
    title: "Hekayat Masr Zaman · The Ring Road",
    category: "MK STUDIO SERIES · SHORT DOCUMENTARY",
    year: "2026",
    description:
      "Why Cairo's Ring Road isn't a ring. The whole story is told on one hand-animated map, with the route changing year by year around the pyramids.",
    roles: ["Script", "Map Animation", "Editing", "Sound Design"],
    format: "portrait",
    runtime: "00:56",
    kind: "documentary",
    videoSrc: "/videos/editing/hekayat-ring-road.mp4",
    previewSrc: "/videos/editing/preview/hekayat-ring-road.mp4",
    posterSrc: "/images/editing/hekayat-ring-road.jpg",
  },
  {
    title: "Lab Offer · Genetic Fitness Test",
    category: "MEDICAL LAB · REEL",
    year: "2026",
    description:
      "A 30-second offer reel for a Saudi medical lab, built on their brand guidelines: specialist on camera, brand-colour captions and data graphics.",
    roles: ["Editing", "Motion Graphics", "Color", "Audio Cleanup"],
    format: "portrait",
    runtime: "00:30",
    kind: "reel",
    videoSrc: "/videos/editing/biolab-genetic-fitness.mp4",
    previewSrc: "/videos/editing/preview/biolab-genetic-fitness.mp4",
    posterSrc: "/images/editing/biolab-genetic-fitness.jpg",
  },
  {
    title: "From Render to Reality",
    category: "INTERIOR DESIGN REEL",
    year: "2026",
    description:
      "A reel for an interior-design studio: a printed render held up on site dissolves into the finished space, with Arabic titles timed to each reveal.",
    roles: ["Editing", "AI Transitions", "Animated Titles"],
    format: "portrait",
    runtime: "00:22",
    kind: "real-estate",
    videoSrc: "/videos/editing/zad-render-to-place.mp4",
    previewSrc: "/videos/editing/preview/zad-render-to-place.mp4",
    posterSrc: "/images/editing/zad-render-to-place.jpg",
  },
  {
    title: "Football Documentary · Ronaldo",
    category: "ARABIC YOUTUBE DOCUMENTARY",
    year: "2026",
    description:
      "An 11-minute Arabic football documentary: kinetic typography, stat graphics and archive footage, every cut and caption synced word-for-word to the voice-over.",
    roles: ["Editing", "Motion Graphics", "Captions", "Sound Design"],
    format: "landscape",
    runtime: "01:00",
    kind: "documentary",
    videoSrc: "/videos/editing/football-doc-ronaldo.mp4",
    previewSrc: "/videos/editing/preview/football-doc-ronaldo.mp4",
    posterSrc: "/images/editing/football-doc-ronaldo.jpg",
  },
  {
    title: "Football Documentary · Vinícius",
    category: "YOUTUBE DOCUMENTARY",
    year: "2026",
    description:
      "A football mystery cut like an investigation: evidence boards, retro-TV archive, data bars and cut-out players, built on a reusable motion-graphics system.",
    roles: ["Editing", "Motion Graphics", "Cut-outs", "Data Graphics"],
    format: "landscape",
    runtime: "01:00",
    kind: "documentary",
    videoSrc: "/videos/editing/football-doc-vinicius.mp4",
    previewSrc: "/videos/editing/preview/football-doc-vinicius.mp4",
    posterSrc: "/images/editing/football-doc-vinicius.jpg",
  },
  {
    title: "Documentary Series · EP 097",
    category: "YOUTUBE DOCUMENTARY",
    year: "2026",
    description:
      "A geopolitics explainer cut like a documentary: chapter title cards, map animations, cinematic B-roll and data graphics woven around the host.",
    roles: ["Editing", "Motion Graphics", "B-roll", "Sound"],
    format: "landscape",
    runtime: "01:00",
    kind: "documentary",
    videoSrc: "/videos/editing/documentary-ep097.mp4",
    previewSrc: "/videos/editing/preview/documentary-ep097.mp4",
    posterSrc: "/images/editing/documentary-ep097.jpg",
  },
  {
    title: "Football Story Reel",
    category: "SPORTS REEL",
    year: "2026",
    description:
      "A 90-second football story built for retention: word-synced Arabic captions and player cut-outs that appear the moment each name is spoken.",
    roles: ["Editing", "Captions", "Cut-outs"],
    format: "portrait",
    runtime: "01:29",
    kind: "reel",
    videoSrc: "/videos/editing/football-reel.mp4",
    previewSrc: "/videos/editing/preview/football-reel.mp4",
    posterSrc: "/images/editing/football-reel.jpg",
  },
  {
    title: "Deutsch Kurs · Episode 01",
    category: "EDUCATIONAL SERIES",
    year: "2026",
    description:
      "A 22-minute German course episode cut into a tight, fast lesson: section title cards, colour-coded bilingual on-screen text, and icons that land on every key word.",
    roles: ["Editing", "Motion Graphics", "Bilingual Captions"],
    format: "landscape",
    runtime: "01:00",
    kind: "course",
    videoSrc: "/videos/editing/deutsch-kurs-ep01.mp4",
    previewSrc: "/videos/editing/preview/deutsch-kurs-ep01.mp4",
    posterSrc: "/images/editing/deutsch-kurs-ep01.jpg",
  },
  {
    title: "German Board · Promo",
    category: "COMMERCIAL",
    year: "2026",
    description:
      "A short promo for a medical-licensing consultancy: punchy animated headlines, synced captions and a branded end card, built for Reels.",
    roles: ["Editing", "Animated Titles", "Captions"],
    format: "portrait",
    runtime: "00:47",
    kind: "reel",
    videoSrc: "/videos/editing/german-board.mp4",
    previewSrc: "/videos/editing/preview/german-board.mp4",
    posterSrc: "/images/editing/german-board.jpg",
  },
  {
    title: "English Vocabulary · Unit One",
    category: "EDUCATIONAL",
    year: "2026",
    description:
      "A vocabulary lesson told as a story: illustrated scenes in a parchment frame, with bilingual word cards that pop in exactly as each word is taught.",
    roles: ["Editing", "Vocabulary Cards", "Visual Storytelling"],
    format: "landscape",
    runtime: "01:00",
    kind: "course",
    videoSrc: "/videos/editing/vocab-unit-one.mp4",
    previewSrc: "/videos/editing/preview/vocab-unit-one.mp4",
    posterSrc: "/images/editing/vocab-unit-one.jpg",
  },
];
