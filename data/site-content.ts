import { SITE_VIDEOS, getVideoByIndex } from "@/lib/media";

export interface ServicePanel {
  num: string;
  tag: string;
  title: string;
  description: string;
  linkText: string;
  linkHref: string;
  videoSrc: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
  imageSrc: string;
}

export interface GalleryItem {
  className: string;
  caption: string;
  videoSrc: string;
  speed: number;
}

export interface CeramicFeature {
  num: string;
  title: string;
  description: string;
}

export interface Testimonial {
  before: string;
  highlight: string;
  after: string;
  name: string;
}

export const SERVICE_PANELS: ServicePanel[] = [
  {
    num: "01 / 06",
    tag: "01 — Correction",
    title: "Paint Correction",
    description:
      "Multi-stage machine polishing that removes swirl marks, oxidation, and fine scratches — restoring true depth and clarity to your paint before anything is sealed in.",
    linkText: "Book Correction",
    linkHref: "#book",
    videoSrc: SITE_VIDEOS.vid01,
  },
  {
    num: "02 / 06",
    tag: "02 — Protection",
    title: "Ceramic Coatings",
    description:
      "A 9H-hardness nano-ceramic layer engineered for hydrophobic beading, chemical resistance, and a gloss that holds up under DFW sun for years, not months.",
    linkText: "See the Coating",
    linkHref: "#ceramic",
    videoSrc: SITE_VIDEOS.vid03,
  },
  {
    num: "03 / 06",
    tag: "03 — Interior",
    title: "Interior Detailing",
    description:
      "Deep extraction, leather conditioning, and steam sanitization — every stitch, vent, and surface brought back to a showroom state, inside and out.",
    linkText: "Book Interior",
    linkHref: "#book",
    videoSrc: SITE_VIDEOS.vid03,
  },
  {
    num: "04 / 06",
    tag: "04 — Exterior",
    title: "Exterior Detailing",
    description:
      "Two-bucket hand wash, decontamination, and wheel-off cleaning — the foundation every correction and coating is built on, done meticulously every time.",
    linkText: "Book Exterior",
    linkHref: "#book",
    videoSrc: SITE_VIDEOS.vid01,
  },
  {
    num: "05 / 06",
    tag: "05 — Restoration",
    title: "Restoration",
    description:
      "Headlight, trim, and paint restoration for vehicles that need more than a detail — bringing aged and neglected surfaces back to their original character.",
    linkText: "Book Restoration",
    linkHref: "#book",
    videoSrc: SITE_VIDEOS.vid02,
  },
  {
    num: "06 / 06",
    tag: "06 — Exotic Care",
    title: "Luxury Vehicle Care",
    description:
      "Specialized handling for exotic and luxury marques — carbon fiber, PPF-safe products, and a bay protocol built around vehicles that don't get second chances.",
    linkText: "Enquire Now",
    linkHref: "#book",
    videoSrc: SITE_VIDEOS.vid03,
  },
];

const PROCESS_STAGE_IMAGES = {
  inspection: "/assets/images/stages/Detailer_inspecting_Porsche_paint_202607042216.jpeg",
  wash: "/assets/images/stages/Supercar_foam_wash_professional_202607042216.jpeg",
  correction: "/assets/images/stages/Car_paint_correction_workshop_202607042216.jpeg",
  coating: "/assets/images/stages/Ceramic_coating_applied_to_supercar_202607042216.jpeg",
  finalInspection:
    "/assets/images/stages/Detailer_inspecting_luxury_sport_202607042216.jpeg",
} as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    title: "Inspection",
    description:
      "A full walk-around under raking light to map swirl marks, contamination, and paint depth before any tool touches the car.",
    imageSrc: PROCESS_STAGE_IMAGES.inspection,
  },
  {
    num: "02",
    title: "Wash & Decontaminate",
    description:
      "Two-bucket foam wash, iron removal, and clay treatment to strip bonded contaminants without marring the surface.",
    imageSrc: PROCESS_STAGE_IMAGES.wash,
  },
  {
    num: "03",
    title: "Paint Correction",
    description:
      "Machine polishing in graduated stages, cutting down imperfections and refining clarity panel by panel.",
    imageSrc: PROCESS_STAGE_IMAGES.correction,
  },
  {
    num: "04",
    title: "Coating & Protection",
    description:
      "Ceramic coating applied in a controlled environment, cured to spec for a lasting chemical bond.",
    imageSrc: PROCESS_STAGE_IMAGES.coating,
  },
  {
    num: "05",
    title: "Final Inspection",
    description:
      "A final light-check and walkthrough with you, so every panel meets the standard before it leaves the bay.",
    imageSrc: PROCESS_STAGE_IMAGES.finalInspection,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { className: "g1", caption: "Coupe / Ceramic", videoSrc: SITE_VIDEOS.vid01, speed: 0.06 },
  { className: "g2", caption: "Interior Detail", videoSrc: SITE_VIDEOS.vid02, speed: 0.1 },
  { className: "g3", caption: "Wheel Restoration", videoSrc: SITE_VIDEOS.vid03, speed: 0.14 },
  { className: "g4", caption: "Paint Correction", videoSrc: SITE_VIDEOS.vid01, speed: 0.08 },
  { className: "g5", caption: "Exotic Bay", videoSrc: SITE_VIDEOS.vid02, speed: 0.12 },
  { className: "g6", caption: "Full Exterior Reveal", videoSrc: SITE_VIDEOS.vid03, speed: 0.05 },
];

export const CERAMIC_VIDEO = SITE_VIDEOS.vid02;

export const HERO_VIDEO = SITE_VIDEOS.vid01;

export const CTA_VIDEO = SITE_VIDEOS.vid03;

export const WHY_VIDEO = SITE_VIDEOS.vid03;

export const BEFORE_VIDEO = SITE_VIDEOS.vid01;

export const AFTER_VIDEO = SITE_VIDEOS.vid02;

export { getVideoByIndex };

export const CERAMIC_FEATURES: CeramicFeature[] = [
  {
    num: "01",
    title: "Hydrophobic Beading",
    description:
      "Water and contaminants sheet off instantly, keeping paint cleaner for longer between washes.",
  },
  {
    num: "02",
    title: "9H Scratch Resistance",
    description:
      "A hardened layer that shields against wash-induced marring and light environmental etching.",
  },
  {
    num: "03",
    title: "UV & Chemical Defense",
    description:
      "Built for Texas sun — resists oxidation, fading, and acidic contamination year-round.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    before:
      "I've had my cars detailed all over DFW — nothing compares to the correction work MZ did on my ",
    highlight: "911",
    after: ". It looks better than the day I bought it.",
    name: "D. Whitfield — Porsche 911",
  },
  {
    before: "The ceramic coating on my ",
    highlight: "Range Rover",
    after: " still beads like day one, two years later. Worth every dollar.",
    name: "S. Martinez — Range Rover Autobiography",
  },
  {
    before: "They treated my ",
    highlight: "R8",
    after: " like it was their own. Meticulous, honest, and the results speak for themselves.",
    name: "J. Okafor — Audi R8",
  },
  {
    before: "Interior detailing brought my ",
    highlight: "Bentley",
    after: " back to life. The attention to every stitch was unreal.",
    name: "C. Reyes — Bentley Continental GT",
  },
];

export const COVERAGE_CITIES = [
  "Dallas",
  "Fort Worth",
  "Plano",
  "Frisco",
  "Southlake",
  "Arlington",
  "Colleyville",
  "Westlake",
];
