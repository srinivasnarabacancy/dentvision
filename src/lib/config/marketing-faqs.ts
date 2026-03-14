export type MarketingFaq = {
  question: string;
  answer: string;
};

export const marketingFaqs: MarketingFaq[] = [
  {
    question: "Can you convert our patient data, documents, and imaging history?",
    answer:
      "Yes. SmartDent Pro is designed for phased migrations from legacy dental systems, including patient demographics, schedules, financial data, documents, and imaging-related history. The exact migration plan depends on the source system and the quality of the exported data."
  },
  {
    question: "Can my team access SmartDent Pro from anywhere?",
    answer:
      "Yes. The platform is browser-based and built for role-aware access across providers, front desk staff, managers, and multi-location operators. Permissions can be scoped so the right people see the right operational and clinical workflows."
  },
  {
    question: "Will our practice have its own database, or is data shared across customers?",
    answer:
      "That is the intended production architecture. SmartDent Pro is being structured around tenant-aware data boundaries, role-based access, audit trails, and Supabase row-level security so each practice workspace stays logically isolated."
  },
  {
    question: "What kind of onboarding and initial training do you provide?",
    answer:
      "The rollout model is centered on implementation planning, migration, team onboarding, and workflow-based training for both providers and administrative staff. The goal is to make go-live practical for the way your clinic already operates."
  },
  {
    question: "How do email and SMS reminders work?",
    answer:
      "Patient communications are handled through SmartDent workflows that coordinate reminder timing, templates, and secure message history. The scaffold is designed to support email and SMS providers so reminders and outreach stay visible alongside appointments and patient records."
  },
  {
    question: "Can we manage multiple dental offices from one cloud workspace?",
    answer:
      "Yes. Multi-location support is part of the product direction, including centralized reporting, cross-site operational visibility, location-aware schedules, and staff oversight. The goal is to help growing groups standardize workflows without losing location context."
  },
  {
    question: "Do you support patient intake forms, consent forms, and document uploads?",
    answer:
      "Yes. SmartDent Pro includes patient records, document management, consent workflows, and secure file handling so forms, scans, and supporting documents stay connected to the same patient timeline."
  },
  {
    question: "Do you support imaging uploads and historical X-ray records?",
    answer:
      "Yes. Imaging and related history are part of the broader patient record strategy, including X-ray uploads, document storage, and image-linked clinical context so teams can work from one connected charting experience."
  },
  {
    question: "Can we configure roles, permissions, and audit-ready access controls?",
    answer:
      "Yes. SmartDent Pro is structured for role-based access with distinct admin, dentist, staff, and patient-facing roles, plus audit logging and compliance-aware operational controls. The production goal is to pair that with stronger policy enforcement and activity visibility."
    }
];
