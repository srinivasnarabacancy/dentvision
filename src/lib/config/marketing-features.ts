import { moduleBlueprints, platformModuleOrder, type ModuleKey } from "@/lib/config/modules";

type FeatureMetric = {
  label: string;
  value: string;
};

type FeatureCopy = {
  eyebrow: string;
  heroTitle: string;
  intro: string;
  metrics: FeatureMetric[];
};

type MarketingFeatureKey =
  | "dashboard"
  | "patients"
  | "appointments"
  | "treatment-plans"
  | "billing"
  | "insurance"
  | "clinical-notes"
  | "inventory"
  | "staff"
  | "reports"
  | "communications";

export type MarketingFeaturePage = {
  slug: ModuleKey;
  href: string;
  label: string;
  eyebrow: string;
  heroTitle: string;
  description: string;
  intro: string;
  highlights: string[];
  navDescription: string;
  metrics: FeatureMetric[];
};

const featureCopy: Record<MarketingFeatureKey, FeatureCopy> = {
  dashboard: {
    eyebrow: "Operations Visibility",
    heroTitle: "Run the practice from one live command center",
    intro:
      "Bring schedule status, revenue signals, follow-up tasks, and urgent exceptions into one dashboard that leaders and teams can trust throughout the day.",
    metrics: [
      { value: "Live", label: "schedule view" },
      { value: "360°", label: "operational snapshot" },
      { value: "Role", label: "aware widgets" }
    ]
  },
  patients: {
    eyebrow: "Patient Records",
    heroTitle: "Keep every patient detail, form, and chart in one clinical record",
    intro:
      "Give staff and providers a single source of truth for demographics, medical history, charting, uploaded files, and visit context without hopping between systems.",
    metrics: [
      { value: "Unified", label: "patient profile" },
      { value: "Secure", label: "document storage" },
      { value: "Fast", label: "record retrieval" }
    ]
  },
  appointments: {
    eyebrow: "Schedule Orchestration",
    heroTitle: "Coordinate chairs, providers, and waitlists without schedule chaos",
    intro:
      "Move from calendar management to proactive schedule optimization with smart reminders, waitlist recovery, and visibility across providers and locations.",
    metrics: [
      { value: "Smart", label: "calendar routing" },
      { value: "Rapid", label: "waitlist fill" },
      { value: "Auto", label: "reminder flows" }
    ]
  },
  "treatment-plans": {
    eyebrow: "Case Acceptance",
    heroTitle: "Turn treatment plans into clear financial and clinical pathways",
    intro:
      "Organize procedures, phases, approvals, and estimates so patients understand the plan and teams can follow every next step with confidence.",
    metrics: [
      { value: "Phased", label: "care plans" },
      { value: "Clear", label: "cost estimates" },
      { value: "Tracked", label: "case status" }
    ]
  },
  billing: {
    eyebrow: "Revenue Operations",
    heroTitle: "Manage invoices, collections, and payment plans in one workflow",
    intro:
      "Reduce billing friction with a modern workflow for ledger visibility, patient payments, recurring plans, and collection follow-through.",
    metrics: [
      { value: "Stripe", label: "ready collections" },
      { value: "Flexible", label: "payment plans" },
      { value: "Visible", label: "aging balances" }
    ]
  },
  insurance: {
    eyebrow: "Claims Coordination",
    heroTitle: "Keep insurance submissions, statuses, and reimbursements organized",
    intro:
      "Support teams handling eligibility, claim packets, attachments, and reimbursement follow-up with less spreadsheet work and fewer missed steps.",
    metrics: [
      { value: "End-to-end", label: "claim tracking" },
      { value: "Policy", label: "coverage context" },
      { value: "Shared", label: "team visibility" }
    ]
  },
  "clinical-notes": {
    eyebrow: "Clinical Documentation",
    heroTitle: "Capture notes faster with AI support and cleaner chairside workflows",
    intro:
      "Speed up documentation with templated notes, voice capture, attachments, and AI-assisted summaries that still keep dentists in control.",
    metrics: [
      { value: "Voice", label: "draft capture" },
      { value: "AI", label: "summary assist" },
      { value: "Rich", label: "attachments" }
    ]
  },
  inventory: {
    eyebrow: "Supply Control",
    heroTitle: "Track consumables, vendors, and low-stock risk before it slows care",
    intro:
      "Monitor supply levels across operatories and locations, set reorder thresholds, and give operations teams a better handle on inventory movement.",
    metrics: [
      { value: "Low-stock", label: "alerts" },
      { value: "Shared", label: "vendor records" },
      { value: "Cross-site", label: "visibility" }
    ]
  },
  staff: {
    eyebrow: "Team Operations",
    heroTitle: "Align roles, schedules, and permissions across the practice",
    intro:
      "Support growing teams with cleaner staff records, scheduling visibility, and role-aware access that scales with your organization.",
    metrics: [
      { value: "Role", label: "based access" },
      { value: "Planned", label: "team scheduling" },
      { value: "Central", label: "staff records" }
    ]
  },
  reports: {
    eyebrow: "Practice Analytics",
    heroTitle: "Turn production, revenue, and growth data into clear decisions",
    intro:
      "Give owners and operators a better read on revenue, patient growth, provider performance, and utilization with reporting that is easy to act on.",
    metrics: [
      { value: "Revenue", label: "trend insight" },
      { value: "Patient", label: "growth analysis" },
      { value: "Provider", label: "performance view" }
    ]
  },
  communications: {
    eyebrow: "Patient Communication",
    heroTitle: "Coordinate reminders, education, and secure messages in one workflow",
    intro:
      "Support patient outreach with SMS and email reminders, secure conversations, education materials, and communication history that stays connected to daily operations.",
    metrics: [
      { value: "SMS", label: "and email flows" },
      { value: "Secure", label: "two-way messaging" },
      { value: "Tracked", label: "communication history" }
    ]
  }
};

export const marketingFeaturePages: MarketingFeaturePage[] = platformModuleOrder.map((slug) => {
  const marketingSlug = slug as MarketingFeatureKey;
  const module = moduleBlueprints[marketingSlug];
  const copy = featureCopy[marketingSlug];

  return {
    slug: marketingSlug,
    href: `/features/${marketingSlug}`,
    label: module.title,
    eyebrow: copy.eyebrow,
    heroTitle: copy.heroTitle,
    description: module.description,
    intro: copy.intro,
    highlights: module.highlights,
    navDescription: module.highlights[0],
    metrics: copy.metrics
  };
});

export function getMarketingFeaturePage(slug: string) {
  return marketingFeaturePages.find((feature) => feature.slug === slug);
}
