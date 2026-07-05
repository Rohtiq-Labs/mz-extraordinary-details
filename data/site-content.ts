import { SITE_VIDEOS } from "@/lib/media";

export interface ServiceCard {
  title: string;
  description: string;
}

export interface GallerySlide {
  id: string;
  type: "video" | "image";
  src: string;
  caption: string;
}

export interface Testimonial {
  before: string;
  highlight: string;
  after: string;
  name: string;
}

export const BOOK_PHONE = "+18175550123";
export const BOOK_PHONE_DISPLAY = "(817) 555-0123";
export const BOOK_SMS = `sms:${BOOK_PHONE}?body=${encodeURIComponent("Hi, I'd like to book a detail.")}`;
export const BOOK_EMAIL = "hello@mzextraordinary.com";

export const SERVICE_CARDS: ServiceCard[] = [
  {
    title: "Paint Correction",
    description: "Remove swirls, scratches, and oxidation. Restore true paint depth.",
  },
  {
    title: "Ceramic Coating",
    description: "Long-lasting protection, deep gloss, and hydrophobic finish.",
  },
  {
    title: "Interior & Exterior Detail",
    description: "Full inside-and-out refresh — wash, decontam, and finish.",
  },
  {
    title: "Restoration & Exotic Care",
    description: "Headlight, trim, and paint restoration for luxury vehicles.",
  },
];

export const HERO_VIDEO = SITE_VIDEOS.vid01;
export const WHY_VIDEO = SITE_VIDEOS.vid03;
export const CTA_VIDEO = SITE_VIDEOS.vid03;
export const BEFORE_VIDEO = SITE_VIDEOS.vid01;
export const AFTER_VIDEO = SITE_VIDEOS.vid02;

export const GALLERY_SLIDES: GallerySlide[] = [
  { id: "g1", type: "video", src: SITE_VIDEOS.vid01, caption: "Paint Correction" },
  { id: "g2", type: "image", src: "/assets/images/stages/Car_paint_correction_workshop_202607042216.jpeg", caption: "Correction Bay" },
  { id: "g3", type: "video", src: SITE_VIDEOS.vid02, caption: "Exterior Detail" },
  { id: "g4", type: "image", src: "/assets/images/stages/Ceramic_coating_applied_to_supercar_202607042216.jpeg", caption: "Ceramic Coating" },
  { id: "g5", type: "video", src: SITE_VIDEOS.vid03, caption: "Full Detail" },
  { id: "g6", type: "image", src: "/assets/images/stages/Supercar_foam_wash_professional_202607042216.jpeg", caption: "Foam Wash" },
  { id: "g7", type: "image", src: "/assets/images/stages/Detailer_inspecting_Porsche_paint_202607042216.jpeg", caption: "Final Inspection" },
];

export const FEATURED_TESTIMONIAL: Testimonial = {
  before:
    "I've had my cars detailed all over DFW — nothing compares to the correction work MZ did on my ",
  highlight: "911",
  after: ". It looks better than the day I bought it.",
  name: "D. Whitfield — Porsche 911",
};

export const COVERAGE_CITIES = [
  "Dallas",
  "Fort Worth",
  "Plano",
  "Frisco",
  "Southlake",
  "Arlington",
];
