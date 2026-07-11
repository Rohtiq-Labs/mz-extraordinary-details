import { SITE_VIDEOS } from "@/lib/media";

export interface ServiceTier {
  label: string;
  price: string;
}

export interface ServicePackage {
  title: string;
  popular?: boolean;
  tiers: ServiceTier[];
  features: string[];
  plusFeatures?: string[];
  bestFor?: string;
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

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    title: "Extraordinary Interior Reset",
    tiers: [
      { label: "Sedan", price: "$150" },
      { label: "SUV", price: "$180" },
      { label: "Truck", price: "$210" },
    ],
    features: [
      "Deep vacuum (seats, carpets, trunk)",
      "Full wipe-down of all surfaces",
      "Steam clean & sanitization",
      "Leather clean & condition",
      "Door jamb wipe",
      "Interior windows cleaned",
      "Light stain removal",
    ],
    bestFor: "Daily drivers that need a fresh, like-new feel.",
  },
  {
    title: "Extraordinary Exterior Shine",
    tiers: [
      { label: "Sedan", price: "$140" },
      { label: "SUV", price: "$160" },
      { label: "Truck", price: "$180" },
    ],
    features: [
      "Premium hand wash",
      "Bug & tar removal",
      "Wheel & tire deep clean",
      "Tire shine",
      "Door jamb rinse",
      "Streak-free exterior windows",
      "Paint sealant protection",
    ],
    bestFor: "Maintaining a glossy, protected finish.",
  },
  {
    title: "The Extraordinary Signature Detail",
    popular: true,
    tiers: [
      { label: "Sedan", price: "$250" },
      { label: "SUV", price: "$300" },
      { label: "Truck", price: "$350" },
    ],
    features: [
      "Everything in Interior Reset",
      "Everything in Exterior Shine",
    ],
    plusFeatures: [
      "Deep crevice blowout",
      "Interior fragrance finish",
      "Clay bar treatment",
    ],
  },
];

export const HERO_VIDEO = "/assets/videos/hero-background.mp4";
export const WHY_VIDEO = SITE_VIDEOS.vid03;
export const CTA_VIDEO = SITE_VIDEOS.vid03;
export const BEFORE_VIDEO = "/assets/videos/before.mp4";
export const AFTER_VIDEO = "/assets/videos/after.mp4";

export const GALLERY_SLIDES: GallerySlide[] = [
  { id: "g1", type: "image", src: "/assets/gallery/gallery-01.jpeg", caption: "Corvette C8 — Signature Detail" },
  { id: "g2", type: "video", src: "/assets/gallery/gallery-clip-01.mp4", caption: "Exterior Shine — In Progress" },
  { id: "g3", type: "image", src: "/assets/gallery/gallery-02.jpeg", caption: "Porsche 911 — Streak-Free Finish" },
  { id: "g4", type: "video", src: "/assets/gallery/gallery-clip-02.mp4", caption: "Paint Sealant — Deep Gloss" },
  { id: "g5", type: "image", src: "/assets/gallery/gallery-03.jpeg", caption: "Porsche Taycan — Matte Black Detail" },
  { id: "g6", type: "video", src: "/assets/gallery/vid-02.mp4", caption: "Interior Reset — Steam & Sanitize" },
  { id: "g7", type: "image", src: "/assets/gallery/gallery-04.jpeg", caption: "Porsche Panamera — Mirror Finish" },
  { id: "g8", type: "video", src: "/assets/gallery/vid-03.mp4", caption: "Signature Detail — Inside & Out" },
  { id: "g9", type: "image", src: "/assets/gallery/gallery-05.jpeg", caption: "GMC Sierra Denali — Truck Detail" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    before: "The Signature Detail on my ",
    highlight: "F-150",
    after: " was worth every dollar — inside and out it looks better than the day I bought it.",
    name: "D. Whitfield — Ford F-150",
  },
  {
    before: "Booked the Exterior Shine for my ",
    highlight: "Camaro",
    after: " and the sealant still has it glossy weeks later. Spotless work.",
    name: "S. Martinez — Chevy Camaro",
  },
  {
    before: "The Interior Reset brought my ",
    highlight: "Tahoe",
    after: " back to life — steam cleaned, conditioned, and smelling brand new.",
    name: "J. Okafor — Chevy Tahoe",
  },
  {
    before: "On time, professional, and meticulous. My ",
    highlight: "Accord",
    after: " has honestly never looked this clean.",
    name: "C. Reyes — Honda Accord",
  },
];

export const COVERAGE_CITIES = [
  "Dallas",
  "Fort Worth",
  "Plano",
  "Frisco",
  "Southlake",
  "Arlington",
];

export const SERVICE_AREA_NOTE =
  "Mobile detailing at your location or welcome you at our bay across the Metroplex.";

export const BUSINESS_HOURS = [
  { days: "Mon – Sat", hours: "9:00 AM – 6:00 PM" },
  { days: "Sunday", hours: "By appointment" },
] as const;
