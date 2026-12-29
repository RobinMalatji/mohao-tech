export const canonicalSiteUrl = "https://mohaotech.com";

function resolveSiteUrl() {
  if (process.env.VERCEL_ENV === "production") {
    return canonicalSiteUrl;
  }

  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    try {
      return new URL(configured).origin;
    } catch {
      // Fall through to platform defaults.
    }
  }

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionHost && !productionHost.includes("vercel.app")) {
    return `https://${productionHost.replace(/^https?:\/\//, "")}`;
  }

  const deploymentHost = process.env.VERCEL_URL?.trim();
  if (deploymentHost) {
    return `https://${deploymentHost.replace(/^https?:\/\//, "")}`;
  }

  return "http://localhost:3000";
}

export function getMetadataBaseUrl() {
  if (process.env.NODE_ENV === "development") {
    return resolveSiteUrl();
  }

  return canonicalSiteUrl;
}

export function getPublicOrigin() {
  return resolveSiteUrl();
}

export const site = {
  name: "Mohao Tech",
  alternateName: "mohaotech",
  tagline: "Technology. Digital Solutions. Business Growth.",
  description:
    "Mohao Tech provides custom software development, websites, Android and iOS apps, digital marketing, search engine optimisation, e-commerce stores and IT support, including PC builds, desktop and laptop repair, that help businesses grow with modern technology.",
  url: resolveSiteUrl(),
  canonicalUrl: canonicalSiteUrl,
  whatsapp: {
    display: "067 108 0097",
    local: "0671080097",
    e164: "+27671080097",
    href: "https://wa.me/27671080097",
    enquiryMessage: "Hello Mohao Tech, I would like to enquire.",
  },
} as const;

export function whatsappHref(message: string = site.whatsapp.enquiryMessage) {
  return `${site.whatsapp.href}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

export const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
] as const;

export const serviceKeys = [
  "software-development",
  "mobile-apps",
  "digital-marketing",
  "seo",
  "ecommerce",
  "it-support",
] as const;

export type ServiceKey = (typeof serviceKeys)[number];

export const enquiryStatuses = [
  "NEW",
  "CONTACTED",
  "IN_PROGRESS",
  "COMPLETED",
  "ARCHIVED",
] as const;

export type EnquiryStatusValue = (typeof enquiryStatuses)[number];

export const enquiryStatusLabels: Record<EnquiryStatusValue, string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
  ARCHIVED: "Archived",
};
