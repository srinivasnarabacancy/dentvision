import { marketingFeaturePages } from "@/lib/config/marketing-features";
import { platformModuleOrder, moduleBlueprints } from "@/lib/config/modules";

export const marketingNavigation = [
  { label: "Features", href: "/features" },
  { label: "Who We Serve", href: "/#who-we-serve" },
  { label: "Services", href: "/#services" },
  { label: "NEW SmartDent Mobile", href: "/#smartdent-mobile" },
  { label: "Knowledge Hub", href: "/#knowledge-hub" },
  { label: "Company", href: "/#company" },
  { label: "Resources", href: "/resources" }
];

export const knowledgeHubNavigation = [
  {
    label: "FAQs",
    href: "/faq",
    description: "Answers on migration, access, reminders, onboarding, and multi-location workflows."
  },
  {
    label: "Pricing",
    href: "/pricing",
    description: "See plan direction, packaging, and platform value across practice growth stages."
  },
  {
    label: "Resource Library",
    href: "/resources",
    description: "Browse videos, webinars, blogs, case studies, and implementation content."
  },
  {
    label: "Videos",
    href: "/resources?type=videos",
    description: "Watch product walkthroughs, workflow stories, and customer-style demos."
  },
  {
    label: "Webinars",
    href: "/resources?type=webinars",
    description: "Explore deeper sessions for operations, analytics, billing, and practice growth."
  },
  {
    label: "Blogs",
    href: "/resources?type=blogs",
    description: "Read practical notes on cloud dental operations, billing, and patient experience."
  }
];

export const marketingFeatureNavigation = [
  {
    label: "Platform Overview",
    href: "/features",
    description: "Explore the full SmartDent Pro module suite for modern dental practices."
  },
  ...marketingFeaturePages.map((feature) => ({
    href: feature.href,
    label: feature.label,
    description: feature.navDescription
  }))
];

export const platformNavigation = platformModuleOrder.map((slug) => ({
  href: slug === "dashboard" ? "/dashboard" : `/${slug}`,
  label: moduleBlueprints[slug].title
}));
