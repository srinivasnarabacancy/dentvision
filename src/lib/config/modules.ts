export type ModuleKey =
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
  | "communications"
  | "documents"
  | "xrays"
  | "prescriptions"
  | "referrals"
  | "recalls"
  | "lab-orders"
  | "consent-forms"
  | "locations"
  | "integrations"
  | "compliance";

export type ModuleBlueprint = {
  slug: ModuleKey;
  title: string;
  description: string;
  highlights: string[];
};

export const moduleBlueprints: Record<ModuleKey, ModuleBlueprint> = {
  dashboard: {
    slug: "dashboard",
    title: "Practice Dashboard",
    description:
      "A role-aware operations cockpit for schedules, revenue visibility, alerts, and clinic performance.",
    highlights: [
      "Daily chairside schedule with status signals",
      "Revenue and collections snapshot cards",
      "Notifications for claims, waitlists, and follow-ups"
    ]
  },
  patients: {
    slug: "patients",
    title: "Patient Management",
    description:
      "Centralized patient records covering demographics, medical history, dental charts, and documents.",
    highlights: [
      "Profiles, emergency contacts, and consent history",
      "Medical history, allergies, and dental charting",
      "Secure X-ray, image, and document uploads"
    ]
  },
  appointments: {
    slug: "appointments",
    title: "Appointment Scheduling",
    description:
      "Calendar-driven scheduling with reminders, waitlists, and intelligent slot optimization.",
    highlights: [
      "Provider and operatory calendar views",
      "Reminder workflows and waitlist management",
      "Rescheduling tools with AI optimization hooks"
    ]
  },
  "treatment-plans": {
    slug: "treatment-plans",
    title: "Treatment Planning",
    description:
      "Structured treatment plans with phased procedures, estimates, approvals, and status tracking.",
    highlights: [
      "Procedure bundles and treatment phases",
      "Cost estimates and case acceptance tracking",
      "Clinical and financial status visibility"
    ]
  },
  billing: {
    slug: "billing",
    title: "Billing & Payments",
    description:
      "Invoices, payment plans, and collection workflows for modern recurring dental operations.",
    highlights: [
      "Invoice generation and ledger tracking",
      "Payment plans and Stripe-ready collections",
      "Outstanding balances and aging visibility"
    ]
  },
  insurance: {
    slug: "insurance",
    title: "Insurance Claims",
    description:
      "Insurance policy management and claim lifecycles from submission through reimbursement.",
    highlights: [
      "Policy enrollment and coverage references",
      "Claim creation and document attachment support",
      "Status tracking across submission stages"
    ]
  },
  "clinical-notes": {
    slug: "clinical-notes",
    title: "Clinical Notes",
    description:
      "Progress notes, attachments, and voice-enabled documentation for faster chairside workflows.",
    highlights: [
      "Dentist notes and templated documentation",
      "Voice-to-text and AI summary pipelines",
      "Image and document attachments"
    ]
  },
  inventory: {
    slug: "inventory",
    title: "Inventory Management",
    description:
      "Supply visibility across operatories and locations with low-stock alerting and vendors.",
    highlights: [
      "Dental supplies and consumables tracking",
      "Low-stock alerts and reorder thresholds",
      "Vendor directory and purchase support"
    ]
  },
  staff: {
    slug: "staff",
    title: "Staff Management",
    description:
      "Role-aware staffing records, schedules, and permissions for administrative and clinical teams.",
    highlights: [
      "Profiles, credentials, and roles",
      "Schedule planning by provider and location",
      "Role-based access and operational permissions"
    ]
  },
  reports: {
    slug: "reports",
    title: "Reports & Analytics",
    description:
      "Financial and operational reporting for patient growth, revenue trends, and chair utilization.",
    highlights: [
      "Revenue, collections, and production metrics",
      "Patient acquisition and retention analytics",
      "Appointment trends and provider performance"
    ]
  },
  communications: {
    slug: "communications",
    title: "Patient Communications",
    description:
      "Secure messaging, reminder workflows, education content, and outbound communication tracking.",
    highlights: [
      "Email and SMS reminder orchestration",
      "Secure two-way patient messaging",
      "Templates, education materials, and communication history"
    ]
  },
  documents: {
    slug: "documents",
    title: "Document Management",
    description:
      "Centralized storage for PDFs, scans, patient documents, and searchable operational files.",
    highlights: [
      "Document upload, tagging, and categorization",
      "Patient-linked scans, forms, and clinical attachments",
      "Search, retention, and access-aware retrieval"
    ]
  },
  xrays: {
    slug: "xrays",
    title: "Digital X-Ray Imaging",
    description:
      "Digital imaging workflows for X-ray uploads, annotations, image history, and chairside review.",
    highlights: [
      "X-ray upload and patient-linked image history",
      "Image annotations, overlays, and comparison views",
      "Secure storage for radiographs and imaging assets"
    ]
  },
  prescriptions: {
    slug: "prescriptions",
    title: "Prescription Management",
    description:
      "Medication workflows for prescribing, refill tracking, and safety-aware clinical review.",
    highlights: [
      "Prescription authoring with medication history",
      "Dosage, refill, and dispensing tracking",
      "Drug interaction alerting hooks and auditability"
    ]
  },
  referrals: {
    slug: "referrals",
    title: "Referral Management",
    description:
      "Track specialist referrals, status updates, shared documents, and communication logs.",
    highlights: [
      "Referral creation and specialist assignment",
      "Status tracking from outbound referral to completion",
      "Communication logs and supporting attachments"
    ]
  },
  recalls: {
    slug: "recalls",
    title: "Recall System",
    description:
      "Automated recall scheduling for cleanings, preventive follow-ups, and patient return campaigns.",
    highlights: [
      "Recall schedules and hygiene reminder timing",
      "Automated follow-up notifications and escalation rules",
      "Campaign tracking for overdue patients"
    ]
  },
  "lab-orders": {
    slug: "lab-orders",
    title: "Lab Case Tracking",
    description:
      "Manage lab orders, turnaround timelines, shipping, and communication with dental labs.",
    highlights: [
      "Lab order creation and case references",
      "Delivery timeline and turnaround tracking",
      "Lab notes, attachments, and communication history"
    ]
  },
  "consent-forms": {
    slug: "consent-forms",
    title: "Consent Form Management",
    description:
      "Digital consent templates, e-signature workflows, and patient-linked legal documentation.",
    highlights: [
      "Template-based consent packet creation",
      "Digital signatures and signed document retention",
      "Consent history by patient, procedure, and location"
    ]
  },
  locations: {
    slug: "locations",
    title: "Multi-Location Management",
    description:
      "Centralize settings, reporting, schedules, and records across multiple dental clinics.",
    highlights: [
      "Practice location profiles and operational settings",
      "Cross-site patient, staff, and reporting visibility",
      "Location-based dashboards and governance controls"
    ]
  },
  integrations: {
    slug: "integrations",
    title: "Integrations",
    description:
      "Manage Stripe, communications, AI, imaging, and partner integrations from one control layer.",
    highlights: [
      "Stripe, Resend, and SMS provider configuration",
      "Partner connectors for imaging, labs, and external systems",
      "Webhook monitoring and integration health status"
    ]
  },
  compliance: {
    slug: "compliance",
    title: "HIPAA & Compliance",
    description:
      "Audit logs, access reporting, encryption controls, and compliance-oriented operational oversight.",
    highlights: [
      "Audit trails and user access history",
      "Compliance reports and security review workflows",
      "Encryption, retention, and operational guardrails"
    ]
  }
};

export const platformModuleOrder: ModuleKey[] = [
  "dashboard",
  "patients",
  "appointments",
  "treatment-plans",
  "billing",
  "insurance",
  "clinical-notes",
  "inventory",
  "staff",
  "reports",
  "communications"
];

export const featuredModuleKeys: ModuleKey[] = [
  "patients",
  "appointments",
  "billing",
  "clinical-notes",
  "reports",
  "communications"
];
