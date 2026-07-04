import type { ServiceItem, NavLink } from "@/lib/types";

export const SERVICES: ServiceItem[] = [
  {
    id: "paint-correction",
    icon: "✦",
    titleKey: "services.paintCorrection.title",
    descriptionKey: "services.paintCorrection.description",
  },
  {
    id: "ceramic-coating",
    icon: "◆",
    titleKey: "services.ceramicCoating.title",
    descriptionKey: "services.ceramicCoating.description",
  },
  {
    id: "interior-restoration",
    icon: "▣",
    titleKey: "services.interiorRestoration.title",
    descriptionKey: "services.interiorRestoration.description",
  },
  {
    id: "exterior-restoration",
    icon: "◈",
    titleKey: "services.exteriorRestoration.title",
    descriptionKey: "services.exteriorRestoration.description",
  },
];

export const NAV_LINKS: NavLink[] = [
  { href: "#home", labelKey: "nav.home" },
  { href: "#services", labelKey: "nav.services" },
  { href: "#about", labelKey: "nav.about" },
  { href: "#gallery", labelKey: "nav.gallery" },
  { href: "#contact", labelKey: "nav.contact" },
];

export const SOCIAL_STATS = {
  posts: 25,
  followers: 103,
  following: 8,
} as const;
