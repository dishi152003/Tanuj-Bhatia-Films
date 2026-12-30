export type ProjectCategory =
  | "All"
  | "Documentary"
  | "Commercial"
  | "Short Film";

export interface FilmProject {
  id: string;
  driveId: string;
  drivePreviewUrl: string;
  driveViewUrl: string;
  fileName: string;
  fileSize: string;
  index: string;
  take: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  categoryLabel: string;
  /** Optional series grouping label (e.g. "White Coat Legends") */
  series?: string;
  year: string;
  image: string;
  /** Optional custom description */
  summary: string;
  credits: { label: string; value: string }[];
}

export interface StudioService {
  title: string;
  summary: string;
  deliverables: string[];
  examples: string[];
}

export const DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1Cc9r0hxZ_j89A-dFJmxGG42L_lJS629E";

export const STUDIO_EMAILS = {
  director: "directtanuj@tanujbhatiafilms.com",
  production: "productioncontact@tanujbhatiafilms.com",
};

export interface SocialLink {
  label: string;
  href: string;
}

/** Official social channels displayed in the footer and returned by the backend API. */
export const SOCIAL_LINKS: SocialLink[] = [
  { label: "YouTube", href: "https://www.youtube.com/user/tjchocolate" },
  { label: "Instagram", href: "https://www.instagram.com/tanujbhatia_" },
  { label: "Facebook", href: "https://facebook.com/tanujbhatia1" },
];

const makeDriveFilm = (
  item: Omit<FilmProject, "drivePreviewUrl" | "driveViewUrl">
): FilmProject => ({
  ...item,
  drivePreviewUrl: `https://drive.google.com/file/d/${item.driveId}/preview`,
  driveViewUrl: `https://drive.google.com/file/d/${item.driveId}/view`,
});

export const FILM_PROJECTS: FilmProject[] = [
  makeDriveFilm({
    id: "army",
    driveId: "1UpK8AhFFTpBeiKPdfROHNPtHzqi2EmqX",
    fileName: "THE BRAVE GORKHA.mp4",
    fileSize: "147 MB",
    index: "01",
    take: "TK.01",
    title: "The Brave Gorkha",
    category: "Documentary",
    categoryLabel: "NON-FICTION FILM",
    year: "2026",
    image: "/images/drive/army.jpg",
    summary:
      "The Brave Gorkha from the Tanuj Bhatia Films showcase. Stream directly inside the frame.",
    credits: [
      { label: "Source", value: "THE BRAVE GORKHA.mp4" },
      { label: "Format", value: "MP4 · 147 MB" },
      { label: "Category", value: "Documentary" },
      { label: "Production", value: "Tanuj Bhatia Films" },
    ],
  }),
  makeDriveFilm({
    id: "nda",
    driveId: "1gnH6_amFVujfve41gktToyOoUiSA4yEW",
    fileName: "75 YEARS OF NDA.mp4",
    fileSize: "101 MB",
    index: "02",
    take: "TK.02",
    title: "75 Years of NDA",
    category: "Documentary",
    categoryLabel: "NATIONAL AWARD WINNER",
    year: "2024",
    image: "/images/drive/nda.jpg",
    summary:
      "Narrated by Amitabh Bachchan. Winner of the Silver Lotus (Best Editing, Non-Feature) at the 72nd National Film Awards 2024, 1st Runner Up (Best Documentary) at DPIFF 2024, and Official Selection at the 19th MIFF 2026 National Competition.",
    credits: [
      { label: "National Award", value: "72nd NFA · Silver Lotus" },
      { label: "Festival", value: "DPIFF 2024 · MIFF 2026" },
      { label: "Direction", value: "Tanuj Bhatia & Tanuka Laghate" },
      { label: "Producer", value: "Punit Balan Group" },
    ],
  }),
  makeDriveFilm({
    id: "operation-maa",
    driveId: "1984cZp_4jAQ1PIXC6WH_iH1_dCrB43iw",
    fileName: "Operation maa Colour.mp4",
    fileSize: "225 MB",
    index: "03",
    take: "TK.03",
    title: "Operation Maa",
    category: "Documentary",
    categoryLabel: "DOCUBAY ORIGINAL · AWARD WINNER",
    year: "2026",
    image: "/images/drive/operation-maa-colour.jpg",
    summary:
      "Award-winning DocuBay Original documentary (final colour-graded cut). Screened live on stage at The DocuBay Screening Room × PVR INOX, Dynamix Mall Juhu, on 15 Dec 2026.",
    credits: [
      { label: "Awards", value: "ATA · AACA · MIFF 2025" },
      { label: "Platform", value: "DocuBay Original" },
      { label: "Grade", value: "Colour Graded" },
      { label: "Production", value: "Tanuj Bhatia Films" },
    ],
  }),
  makeDriveFilm({
    id: "puqaar",
    driveId: "1QRuim4Ivt-zGKHzzF2JdwdcC7EHTC5Dg",
    fileName: "PUQAAR.mp4",
    fileSize: "80 MB",
    index: "04",
    take: "TK.04",
    title: "Puqaar",
    category: "Short Film",
    categoryLabel: "SHORT FILM",
    year: "2026",
    image: "/images/drive/puqaar.jpg",
    summary:
      "Puqaar from the Tanuj Bhatia Films showcase. Click play to watch the full cut.",
    credits: [
      { label: "Source", value: "PUQAAR.mp4" },
      { label: "Format", value: "MP4 · 80 MB" },
      { label: "Category", value: "Short Film" },
      { label: "Production", value: "Tanuj Bhatia Films" },
    ],
  }),
  makeDriveFilm({
    id: "police",
    driveId: "1PCSCxzqZvLvRjfv7-X8XbwTj6lkx5LM3",
    fileName: "TARANG, PUNE POLICE.mp4",
    fileSize: "30 MB",
    index: "05",
    take: "TK.05",
    title: "Tarang, Pune Police",
    category: "Commercial",
    categoryLabel: "CAMPAIGN FILM",
    year: "2026",
    image: "/images/drive/police.jpg",
    summary:
      "Tarang, Pune Police campaign film from the Tanuj Bhatia Films showcase.",
    credits: [
      { label: "Source", value: "TARANG, PUNE POLICE.mp4" },
      { label: "Format", value: "MP4 · 30 MB" },
      { label: "Category", value: "Commercial" },
      { label: "Production", value: "Tanuj Bhatia Films" },
    ],
  }),
  makeDriveFilm({
    id: "hdfc",
    driveId: "1FOUmj1m9x_1YnfQ0av1928aK-6GK9pGR",
    fileName: "DABBAWALAS, HDFC LIFE.mp4",
    fileSize: "40 MB",
    index: "06",
    take: "TK.06",
    title: "Dabbawalas, HDFC Life",
    category: "Commercial",
    categoryLabel: "COMMERCIAL CAMPAIGN",
    year: "2026",
    image: "/images/work-hdfc.jpg",
    summary:
      "Dabbawalas, HDFC Life campaign film from the Tanuj Bhatia Films showcase. Click play to stream the video.",
    credits: [
      { label: "Source", value: "DABBAWALAS, HDFC LIFE.mp4" },
      { label: "Format", value: "MP4 · 40 MB" },
      { label: "Category", value: "Commercial" },
      { label: "Production", value: "Tanuj Bhatia Films" },
    ],
  }),
  makeDriveFilm({
    id: "wcl",
    driveId: "1BZCsznL6XY_cWn7_2CFN6hRxu-_NOOvX",
    fileName: "WHITE COAT LEGENDS.mp4",
    fileSize: "107 MB",
    index: "07",
    take: "TK.07",
    title: "White Coat Legends",
    category: "Commercial",
    categoryLabel: "SERIES · FEATURE SHOWCASE",
    series: "White Coat Legends",
    year: "2026",
    image: "/images/drive/wcl.jpg",
    summary:
      "Lead showcase film from the White Coat Legends series (WHITE COAT LEGENDS.mp4). Click play to stream inline.",
    credits: [
      { label: "Series", value: "White Coat Legends" },
      { label: "Part", value: "Main Showcase" },
      { label: "Format", value: "MP4 · 107 MB" },
      { label: "Production", value: "Tanuj Bhatia Films" },
    ],
  }),
  makeDriveFilm({
    id: "dr-d",
    driveId: "1L2_krgXXiHCIT6JoXoqWCQdQN1LMYYtx",
    fileName: "WHITE COAT LEGENDS.mp4",
    fileSize: "280 MB",
    index: "08",
    take: "TK.08",
    title: "White Coat Legends — Ep. 01 (Dr D)",
    category: "Commercial",
    categoryLabel: "SERIES · EPISODE 01",
    series: "White Coat Legends",
    year: "2026",
    image: "/images/drive/dr-d.jpg",
    summary:
      "Episode 01 of the White Coat Legends series (Dr D · WHITE COAT LEGENDS.mp4). Click play to watch inline.",
    credits: [
      { label: "Series", value: "White Coat Legends" },
      { label: "Episode", value: "Ep. 01 · Dr D" },
      { label: "Format", value: "MP4 · 280 MB" },
      { label: "Production", value: "Tanuj Bhatia Films" },
    ],
  }),
  makeDriveFilm({
    id: "dr-h",
    driveId: "1FuGeCbqYy9B1YqdHSJGUHpoMYtWgNJER",
    fileName: "WHITE COAT LEGENDS.mp4",
    fileSize: "123 MB",
    index: "09",
    take: "TK.09",
    title: "White Coat Legends — Ep. 02 (Dr H)",
    category: "Commercial",
    categoryLabel: "SERIES · EPISODE 02",
    series: "White Coat Legends",
    year: "2026",
    image: "/images/drive/dr-h.jpg",
    summary:
      "Episode 02 of the White Coat Legends series (Dr H · WHITE COAT LEGENDS.mp4). Click play to watch inline.",
    credits: [
      { label: "Series", value: "White Coat Legends" },
      { label: "Episode", value: "Ep. 02 · Dr H" },
      { label: "Format", value: "MP4 · 123 MB" },
      { label: "Production", value: "Tanuj Bhatia Films" },
    ],
  }),
  makeDriveFilm({
    id: "dr-s",
    driveId: "1ao-WL5269Nj_4IKIegPqR_jJeNyKhgSb",
    fileName: "WHITE COAT LEGENDS.mp4",
    fileSize: "116 MB",
    index: "10",
    take: "TK.10",
    title: "White Coat Legends — Ep. 03 (Dr S)",
    category: "Commercial",
    categoryLabel: "SERIES · EPISODE 03",
    series: "White Coat Legends",
    year: "2026",
    image: "/images/drive/dr-s.jpg",
    summary:
      "Episode 03 of the White Coat Legends series (Dr S · WHITE COAT LEGENDS.mp4). Click play to watch inline.",
    credits: [
      { label: "Series", value: "White Coat Legends" },
      { label: "Episode", value: "Ep. 03 · Dr S" },
      { label: "Format", value: "MP4 · 116 MB" },
      { label: "Production", value: "Tanuj Bhatia Films" },
    ],
  }),
  makeDriveFilm({
    id: "dr-ss",
    driveId: "17PB3Be_kUbR7lzzKOJ-RfSQ0c_ljpwqM",
    fileName: "WHITE COAT LEGENDS.mp4",
    fileSize: "71 MB",
    index: "11",
    take: "TK.11",
    title: "White Coat Legends — Ep. 04 (Dr SS)",
    category: "Commercial",
    categoryLabel: "SERIES · EPISODE 04",
    series: "White Coat Legends",
    year: "2026",
    image: "/images/drive/dr-ss.jpg",
    summary:
      "Episode 04 of the White Coat Legends series (Dr SS · WHITE COAT LEGENDS.mp4). Click play to watch inline.",
    credits: [
      { label: "Series", value: "White Coat Legends" },
      { label: "Episode", value: "Ep. 04 · Dr SS" },
      { label: "Format", value: "MP4 · 71 MB" },
      { label: "Production", value: "Tanuj Bhatia Films" },
    ],
  }),
];

export const STUDIO_SERVICES: StudioService[] = [
  {
    title: "Documentaries & Non-Fiction",
    summary:
      "Feature documentaries, institutional histories, and observational films built through careful research and long-form access.",
    deliverables: [
      "Research & treatment development",
      "Multi-location principal photography",
      "Archival integration & narration",
      "Festival & OTT master delivery",
    ],
    examples: ["75 Years of NDA", "Operation Maa", "The Brave Gorkha"],
  },
  {
    title: "Commercials & Brand Films",
    summary:
      "TVCs, digital launch films, and brand stories conceived and directed from script through final edit.",
    deliverables: [
      "Concept & director’s treatment",
      "Casting & location scouting",
      "Full production & camera unit",
      "Hero film + social cutdowns",
    ],
    examples: ["Dabbawalas, HDFC Life", "Tarang, Pune Police", "White Coat Legends"],
  },
  {
    title: "Series & Long-Form",
    summary:
      "Show direction and production for streaming platforms including Netflix, Amazon Prime Video, Zee5, JioHotstar, and DocuBay.",
    deliverables: [
      "Show bible & episode arcs",
      "Season direction & unit leadership",
      "Field access & release coordination",
      "Platform-compliant finishing",
    ],
    examples: ["Regiment Diaries", "White Coat Legends"],
  },
  {
    title: "Short Films & Fiction",
    summary:
      "Original narrative shorts developed in-house for festivals, screenings, and cultural collaborations.",
    deliverables: [
      "Screenwriting & storyboarding",
      "Performance-driven direction",
      "Production design & sound",
      "Festival strategy & theatrical screenings",
    ],
    examples: ["Puqaar", "Heroes"],
  },
  {
    title: "Post-Production & Finishing",
    summary:
      "Offline and online editing, colour grading, sound design, and final theatrical or OTT masters.",
    deliverables: [
      "Award-winning narrative editing",
      "DI colour grading & look development",
      "Original score, mix & sound design",
      "4K theatrical, DCP & streaming exports",
    ],
    examples: ["Operation Maa (Graded Cut)", "75 Years of NDA"],
  },
];

export const PLATFORMS = [
  { name: "Netflix", kind: "OTT" },
  { name: "Amazon Prime Video", kind: "OTT" },
  { name: "Zee5", kind: "OTT" },
  { name: "JioHotstar", kind: "OTT" },
  { name: "DocuBay", kind: "ORIGINAL" },
  { name: "EPIC TV", kind: "SERIES" },
  { name: "National Defence Academy", kind: "DOCUMENTARY" },
  { name: "HDFC Life", kind: "CAMPAIGN" },
  { name: "Docflix", kind: "SERIES" },
  { name: "Mankind", kind: "BRAND" },
];
