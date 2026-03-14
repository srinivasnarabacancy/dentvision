export const marketingResourceTypes = [
  { slug: "all", label: "All" },
  { slug: "videos", label: "Videos" },
  { slug: "webinars", label: "Webinars" },
  { slug: "blogs", label: "Blogs" },
  { slug: "ebooks", label: "eBooks" },
  { slug: "orange-papers", label: "Orange Papers" },
  { slug: "brochures", label: "Brochures" },
  { slug: "news", label: "News" },
  { slug: "articles", label: "Articles" },
  { slug: "quick-guides", label: "Quick Guides" },
  { slug: "case-studies", label: "Case Studies" }
] as const;

export const marketingResourceTopics = [
  { slug: "imaging", label: "Imaging" },
  { slug: "business-analytics", label: "Business Analytics" },
  { slug: "scheduling", label: "Scheduling" },
  { slug: "charting", label: "Charting" },
  { slug: "billing", label: "Billing" },
  { slug: "reporting", label: "Reporting" },
  { slug: "patient-engagement", label: "Patient Engagement" },
  { slug: "cloud-based-software", label: "Cloud-Based Software" },
  { slug: "claims", label: "Claims" },
  { slug: "disaster-recovery", label: "Disaster Recovery" },
  { slug: "security", label: "Security" },
  { slug: "multi-location", label: "Multi-location" }
] as const;

export type MarketingResourceTypeTab = (typeof marketingResourceTypes)[number]["slug"];
export type MarketingResourceType = Exclude<MarketingResourceTypeTab, "all">;
export type MarketingResourceTopic = (typeof marketingResourceTopics)[number]["slug"];

type MarketingResourceStat = {
  label: string;
  value: string;
};

type MarketingResourceSeed = {
  slug: string;
  title: string;
  description: string;
  type: MarketingResourceType;
  publishedAt: string;
  topics: MarketingResourceTopic[];
  audience: string;
  artEyebrow: string;
  artTitle: string;
  cardGradient: string;
  stats: MarketingResourceStat[];
  takeaways: string[];
  videoSrc?: string;
};

export type MarketingResource = MarketingResourceSeed & {
  href: string;
};

const resourceSeeds: MarketingResourceSeed[] = [
  {
    slug: "cloud-imaging-workflow-video",
    title: "Cloud Imaging Workflow for Modern Dental Teams",
    description:
      "See how SmartDent Pro keeps X-rays, annotations, and charting steps in one chairside workflow without bouncing between tools.",
    type: "videos",
    publishedAt: "2026-03-08T00:00:00.000Z",
    topics: ["imaging", "charting", "patient-engagement"],
    audience: "Dentists, assistants, and practices with imaging-heavy daily workflows.",
    artEyebrow: "Chairside Video",
    artTitle: "Imaging in one cloud workflow",
    cardGradient: "from-[#d8eef4] via-[#f6fbfd] to-[#ffead8]",
    stats: [
      { value: "2", label: "click handoff to charting" },
      { value: "Live", label: "annotation visibility" },
      { value: "1", label: "shared patient timeline" }
    ],
    takeaways: [
      "Capture and review images without leaving the patient record.",
      "Keep annotations visible to both clinical and front-desk teams when needed.",
      "Reduce repeat clicks between imaging, notes, and treatment planning."
    ],
    videoSrc: "/videos/clinic-demo.mp4"
  },
  {
    slug: "schedule-recovery-webinar",
    title: "Recover More Open Chair Time with Waitlist and Recall Automation",
    description:
      "A webinar for practices that want fewer schedule gaps, faster confirmation loops, and better follow-up after cancellations.",
    type: "webinars",
    publishedAt: "2026-03-02T00:00:00.000Z",
    topics: ["scheduling", "patient-engagement", "reporting"],
    audience: "Front desk leaders and operations managers improving utilization.",
    artEyebrow: "Live Webinar",
    artTitle: "Turn cancellations into filled chairs",
    cardGradient: "from-[#dce8f6] via-[#f8fafc] to-[#dff5ef]",
    stats: [
      { value: "41%", label: "faster waitlist recovery" },
      { value: "Same-day", label: "confirmation actions" },
      { value: "Live", label: "schedule reporting" }
    ],
    takeaways: [
      "Use waitlist ranking to offer open slots to the right patients first.",
      "Track where confirmation breakdowns are slowing the day.",
      "Pair recalls with schedule optimization instead of manual outreach."
    ],
    videoSrc: "/videos/clinic-demo.mp4"
  },
  {
    slug: "transitioning-to-the-cloud-blog",
    title: "How to Transition a Dental Practice to the Cloud Without Workflow Shock",
    description:
      "A practical migration guide for teams moving off on-premise systems while keeping schedules, billing, and records stable.",
    type: "blogs",
    publishedAt: "2026-02-21T00:00:00.000Z",
    topics: ["cloud-based-software", "business-analytics", "disaster-recovery"],
    audience: "Owners and administrators planning a platform migration.",
    artEyebrow: "Migration Blog",
    artTitle: "Transitioning to the cloud",
    cardGradient: "from-[#fbe2a7] via-[#fff4d9] to-[#ffd7bf]",
    stats: [
      { value: "3", label: "migration phases" },
      { value: "Lower", label: "downtime risk" },
      { value: "Shared", label: "change plan" }
    ],
    takeaways: [
      "Phase rollout by operational dependency, not by department names alone.",
      "Audit integrations and document stores before moving live schedules.",
      "Use reporting checkpoints during migration to validate stability."
    ]
  },
  {
    slug: "imaging-and-charting-blog",
    title: "Imaging and Digital Charting: A Better Chairside Workflow",
    description:
      "Explore how integrated imaging and charting can shorten clinical clicks while improving handoff into treatment planning and billing.",
    type: "blogs",
    publishedAt: "2026-02-18T00:00:00.000Z",
    topics: ["imaging", "charting", "billing"],
    audience: "Clinical teams focused on chairside efficiency and documentation quality.",
    artEyebrow: "Clinical Blog",
    artTitle: "Charting meets imaging",
    cardGradient: "from-[#d6ecf3] via-[#f7fbfc] to-[#e7f0ff]",
    stats: [
      { value: "Fewer", label: "duplicate entries" },
      { value: "Cleaner", label: "billing handoff" },
      { value: "Faster", label: "visit wrap-up" }
    ],
    takeaways: [
      "Keep image review, chart updates, and procedure context together.",
      "Support cleaner code capture when clinical data stays connected.",
      "Improve visit closeout for assistants and billing teams."
    ]
  },
  {
    slug: "imaging-annotation-playbook-ebook",
    title: "The Dental Imaging Annotation Playbook",
    description:
      "A downloadable guide to organizing patient image history, annotations, and communication moments across the care journey.",
    type: "ebooks",
    publishedAt: "2026-02-09T00:00:00.000Z",
    topics: ["imaging", "charting", "patient-engagement"],
    audience: "Practices building a more visual, patient-friendly treatment process.",
    artEyebrow: "eBook",
    artTitle: "Annotation playbook",
    cardGradient: "from-[#d9eef2] via-[#f8fafc] to-[#fff0e5]",
    stats: [
      { value: "5", label: "annotation patterns" },
      { value: "Visual", label: "patient education" },
      { value: "Clear", label: "historical context" }
    ],
    takeaways: [
      "Standardize how providers highlight findings across visits.",
      "Make treatment explanations easier for patients to follow.",
      "Keep image history usable over long treatment timelines."
    ]
  },
  {
    slug: "claims-automation-orange-paper",
    title: "Orange Paper: Claims Automation That Still Keeps Staff in Control",
    description:
      "A strategy brief on reducing claim lag, organizing attachments, and improving reimbursement follow-up with smarter workflow cues.",
    type: "orange-papers",
    publishedAt: "2026-01-28T00:00:00.000Z",
    topics: ["claims", "billing", "reporting"],
    audience: "Revenue-cycle teams balancing claim speed with documentation accuracy.",
    artEyebrow: "Strategy Brief",
    artTitle: "Claims with less drag",
    cardGradient: "from-[#ffe1cc] via-[#fff3ea] to-[#f4f8fc]",
    stats: [
      { value: "Less", label: "attachment chasing" },
      { value: "Faster", label: "status visibility" },
      { value: "Better", label: "follow-up timing" }
    ],
    takeaways: [
      "Bring claim packet steps into one operational queue.",
      "Use status tracking to avoid slow reimbursement blind spots.",
      "Reduce manual back-and-forth around missing documentation."
    ]
  },
  {
    slug: "patient-payments-brochure",
    title: "Brochure: Modern Patient Payments for Dental Practices",
    description:
      "A compact overview of online payments, plans, statements, and the patient billing experience inside SmartDent Pro.",
    type: "brochures",
    publishedAt: "2026-01-18T00:00:00.000Z",
    topics: ["billing", "patient-engagement"],
    audience: "Teams improving collections without making billing feel harder for patients.",
    artEyebrow: "Product Brochure",
    artTitle: "Payments patients can actually use",
    cardGradient: "from-[#dceaf4] via-[#f9fbfd] to-[#ffe5d1]",
    stats: [
      { value: "Online", label: "payment options" },
      { value: "Flexible", label: "payment plans" },
      { value: "Clear", label: "statement view" }
    ],
    takeaways: [
      "Offer patients clearer payment moments before balances age.",
      "Support payment plans without losing ledger visibility.",
      "Reduce friction between the front desk and self-service billing."
    ]
  },
  {
    slug: "multi-location-revenue-news",
    title: "News: SmartDent Adds Multi-location Revenue Dashboards",
    description:
      "A release note covering new consolidated reporting for production, collections, and schedule utilization across growing groups.",
    type: "news",
    publishedAt: "2026-01-11T00:00:00.000Z",
    topics: ["business-analytics", "reporting", "multi-location"],
    audience: "Practice owners and operators watching performance across locations.",
    artEyebrow: "Product News",
    artTitle: "Location-level performance visibility",
    cardGradient: "from-[#dbe8f6] via-[#f7fbfd] to-[#e3f6ef]",
    stats: [
      { value: "Group", label: "roll-up revenue view" },
      { value: "Daily", label: "location pacing" },
      { value: "Cleaner", label: "ops reviews" }
    ],
    takeaways: [
      "Review performance by practice and by group from the same workspace.",
      "Compare production and collections trends without spreadsheet export.",
      "Give regional leaders a faster daily read on operational health."
    ]
  },
  {
    slug: "chairside-analytics-article",
    title: "Article: Which KPIs Actually Help a Dental Front Desk Run Better?",
    description:
      "A practical article on choosing scheduling, collections, and patient follow-up metrics that teams can actually act on.",
    type: "articles",
    publishedAt: "2025-12-20T00:00:00.000Z",
    topics: ["business-analytics", "scheduling", "reporting"],
    audience: "Practice administrators refining weekly and daily KPI reviews.",
    artEyebrow: "Editorial Article",
    artTitle: "Metrics that matter at the desk",
    cardGradient: "from-[#eff3f8] via-[#ffffff] to-[#dceff2]",
    stats: [
      { value: "3", label: "core KPI buckets" },
      { value: "Daily", label: "review cadence" },
      { value: "Actionable", label: "signal design" }
    ],
    takeaways: [
      "Choose metrics that change decisions, not just dashboards.",
      "Separate leading indicators from end-of-month lagging numbers.",
      "Give teams a simpler scorecard they can improve week by week."
    ]
  },
  {
    slug: "recall-reminders-quick-guide",
    title: "Quick Guide: Build a Recall System Patients Actually Respond To",
    description:
      "A short guide to cleaning reminders, follow-up timing, and recall messaging that supports rebooking without overwhelming staff.",
    type: "quick-guides",
    publishedAt: "2025-12-08T00:00:00.000Z",
    topics: ["patient-engagement", "scheduling"],
    audience: "Front desk teams improving hygiene recall and follow-up completion.",
    artEyebrow: "Quick Guide",
    artTitle: "Recall reminders that rebook faster",
    cardGradient: "from-[#dff1ea] via-[#f8fcfb] to-[#fff0e0]",
    stats: [
      { value: "3-step", label: "recall cadence" },
      { value: "Better", label: "rebooking rate" },
      { value: "Less", label: "manual chasing" }
    ],
    takeaways: [
      "Use follow-up windows that match visit type and patient behavior.",
      "Combine reminders with self-service confirmation options.",
      "Track which recall sequences actually lead to bookings."
    ]
  },
  {
    slug: "group-practice-case-study",
    title: "Case Study: A Four-location Group Standardizes Billing and Scheduling",
    description:
      "Learn how a growing dental group aligned front-desk workflows, financial reporting, and patient communication on one platform.",
    type: "case-studies",
    publishedAt: "2025-11-24T00:00:00.000Z",
    topics: ["multi-location", "billing", "business-analytics"],
    audience: "Growing groups replacing disconnected office-by-office systems.",
    artEyebrow: "Customer Story",
    artTitle: "One operating model across four offices",
    cardGradient: "from-[#dce7f5] via-[#f8fbfd] to-[#ffe6d6]",
    stats: [
      { value: "4", label: "locations aligned" },
      { value: "Single", label: "reporting rhythm" },
      { value: "Less", label: "handoff friction" }
    ],
    takeaways: [
      "Standardize intake, billing, and reminder flows across locations.",
      "Give leadership a shared view of revenue and schedule performance.",
      "Reduce office-to-office variance in patient follow-up."
    ]
  },
  {
    slug: "imaging-resilience-blog",
    title: "How Dental Imaging Workflows Benefit from Cloud Backup and Recovery",
    description:
      "A blog for practices protecting patient image history, access continuity, and recovery planning as data volumes grow.",
    type: "blogs",
    publishedAt: "2025-11-06T00:00:00.000Z",
    topics: ["imaging", "cloud-based-software", "disaster-recovery"],
    audience: "Practices thinking about continuity, storage, and imaging access risk.",
    artEyebrow: "Operations Blog",
    artTitle: "Protect imaging continuity",
    cardGradient: "from-[#dcecf4] via-[#f7fbfd] to-[#e8eefb]",
    stats: [
      { value: "Secure", label: "image continuity" },
      { value: "Lower", label: "downtime impact" },
      { value: "Shared", label: "recovery planning" }
    ],
    takeaways: [
      "Keep imaging access part of your broader continuity plan.",
      "Reduce dependence on one local workstation or server path.",
      "Design backup workflows that still preserve chairside speed."
    ]
  },
  {
    slug: "security-for-digital-records-article",
    title: "Article: What Strong Access Logging Looks Like in a Dental SaaS Platform",
    description:
      "Review how audit trails, file access events, and role-based permissions support a safer record environment for dental teams.",
    type: "articles",
    publishedAt: "2025-10-29T00:00:00.000Z",
    topics: ["security", "charting", "multi-location"],
    audience: "Operators evaluating governance, access controls, and compliance posture.",
    artEyebrow: "Security Article",
    artTitle: "Access logging without admin drag",
    cardGradient: "from-[#e6ecf7] via-[#fbfcfe] to-[#d9ecf0]",
    stats: [
      { value: "Role", label: "aware access traces" },
      { value: "File", label: "event visibility" },
      { value: "Audit", label: "ready posture" }
    ],
    takeaways: [
      "Track sensitive record interactions without slowing clinical work.",
      "Make access review easier for operators and compliance teams.",
      "Support stronger governance as more locations share data."
    ]
  }
];

export const marketingResources: MarketingResource[] = resourceSeeds.map((resource) => ({
  ...resource,
  href: `/resources/${resource.slug}`
}));

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC"
});

export function formatMarketingResourceDate(value: string) {
  return dateFormatter.format(new Date(value));
}

export function getMarketingResourceTypeLabel(type: MarketingResourceType) {
  return marketingResourceTypes.find((item) => item.slug === type)?.label ?? type;
}

export function getMarketingResourceTopicLabel(topic: MarketingResourceTopic) {
  return marketingResourceTopics.find((item) => item.slug === topic)?.label ?? topic;
}

export function isMarketingResourceType(value: string): value is MarketingResourceType {
  return marketingResourceTypes.some((item) => item.slug === value && item.slug !== "all");
}

export function isMarketingResourceTopic(value: string): value is MarketingResourceTopic {
  return marketingResourceTopics.some((item) => item.slug === value);
}

export function getMarketingResource(slug: string) {
  return marketingResources.find((resource) => resource.slug === slug);
}

export function getFilteredMarketingResources(filters?: {
  type?: MarketingResourceType;
  topic?: MarketingResourceTopic;
}) {
  return marketingResources.filter((resource) => {
    const typeMatches = !filters?.type || resource.type === filters.type;
    const topicMatches = !filters?.topic || resource.topics.includes(filters.topic);

    return typeMatches && topicMatches;
  });
}

export function getRelatedMarketingResources(resource: MarketingResource, limit = 3) {
  return marketingResources
    .filter((candidate) => candidate.slug !== resource.slug)
    .map((candidate) => {
      const sharedTopics = candidate.topics.filter((topic) => resource.topics.includes(topic)).length;
      const sameTypeBonus = candidate.type === resource.type ? 1 : 0;

      return {
        candidate,
        score: sharedTopics * 2 + sameTypeBonus
      };
    })
    .sort((left, right) => right.score - left.score)
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

export function isPlayableMarketingResource(resource: MarketingResource) {
  return resource.type === "videos" || resource.type === "webinars";
}
