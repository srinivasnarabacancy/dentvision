"use client";

import Link from "next/link";
import { useState } from "react";

type WorkflowShowcaseItem = {
  slug: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  teamWins: string[];
  patientWins: string[];
  metric: {
    label: string;
    value: string;
  };
  href: string;
  icon: "calendar" | "message" | "clipboard" | "plan" | "notes" | "billing" | "report";
};

const workflowShowcase: WorkflowShowcaseItem[] = [
  {
    slug: "appointments",
    label: "Scheduling",
    eyebrow: "Flow highlight",
    title: "Smart schedules that stay usable when the day changes",
    description:
      "Coordinate providers, operatories, reminders, and waitlist openings from one live schedule instead of scattered calendars and phone callbacks.",
    teamWins: [
      "Conflict detection before the front desk commits a slot",
      "Waitlist recovery surfaced directly in the daily view",
      "Reminder timing and chair status stay visible throughout the day"
    ],
    patientWins: [
      "Faster confirmations and fewer appointment back-and-forth loops",
      "Smoother rebooking after cancellations or schedule changes",
      "Clearer reminders before they arrive in the office"
    ],
    metric: {
      value: "41%",
      label: "faster waitlist recovery"
    },
    href: "/features/appointments",
    icon: "calendar"
  },
  {
    slug: "communications",
    label: "Communications",
    eyebrow: "Workflow signal",
    title: "Patient messaging that stays connected to operations",
    description:
      "Keep reminders, secure conversations, education material, and task follow-up tied to the patient record instead of buried across inboxes.",
    teamWins: [
      "SMS and email reminders tracked in one communication history",
      "Secure conversations linked to the same patient timeline",
      "Templates reduce repetitive front-desk outreach work"
    ],
    patientWins: [
      "Timely updates without needing to call the office repeatedly",
      "More confidence about next steps, forms, and visit prep",
      "A friendlier communication experience that still feels organized"
    ],
    metric: {
      value: "1",
      label: "shared message history"
    },
    href: "/features/communications",
    icon: "message"
  },
  {
    slug: "patients",
    label: "Intake & Records",
    eyebrow: "Clinical context",
    title: "Patient intake and records without the swivel-chair overhead",
    description:
      "Bring demographics, history, forms, documents, and chart context into one patient profile so staff and providers start the visit aligned.",
    teamWins: [
      "Patient forms and records show up in the same operational workspace",
      "Clinical teams stop re-entering details already captured at intake",
      "Documents, consent history, and charts stay attached to the record"
    ],
    patientWins: [
      "Less repetitive form filling at the front desk",
      "Faster check-in and fewer paper handoffs",
      "A cleaner experience when returning for follow-up visits"
    ],
    metric: {
      value: "360°",
      label: "patient profile visibility"
    },
    href: "/features/patients",
    icon: "clipboard"
  },
  {
    slug: "treatment-plans",
    label: "Treatment Planning",
    eyebrow: "Case acceptance",
    title: "Treatment plans patients can understand and teams can follow",
    description:
      "Turn procedures, phases, estimates, and approvals into a shared care pathway that supports clearer conversations and fewer dropped next steps.",
    teamWins: [
      "Procedure phases and costs stay visible from consult to acceptance",
      "Teams know exactly what is pending clinically and financially",
      "Case handoffs are easier when every stage has status context"
    ],
    patientWins: [
      "A clearer understanding of phased treatment and expected costs",
      "Less confusion about what happens next after the consultation",
      "More confidence agreeing to treatment with transparent estimates"
    ],
    metric: {
      value: "Phased",
      label: "care plans made clear"
    },
    href: "/features/treatment-plans",
    icon: "plan"
  },
  {
    slug: "clinical-notes",
    label: "Clinical Notes",
    eyebrow: "Chairside speed",
    title: "Documentation that supports providers instead of slowing them down",
    description:
      "Capture structured notes, attachments, and AI-assisted summaries while keeping the dentist in control of the final record.",
    teamWins: [
      "Templates and voice capture reduce repetitive note entry",
      "Images and files attach directly where the clinical story lives",
      "Review-ready summaries save time without removing oversight"
    ],
    patientWins: [
      "More complete visit documentation across longer treatment journeys",
      "Fewer missed details between providers and follow-up appointments",
      "A smoother chairside pace during note-heavy encounters"
    ],
    metric: {
      value: "AI",
      label: "summary assist built in"
    },
    href: "/features/clinical-notes",
    icon: "notes"
  },
  {
    slug: "billing",
    label: "Billing & Payments",
    eyebrow: "Revenue operations",
    title: "Billing that feels cleaner for staff and clearer for patients",
    description:
      "Move invoices, payment plans, balances, and collections visibility into one workflow instead of juggling ledgers, notes, and payment follow-up separately.",
    teamWins: [
      "Outstanding balances and payment activity stay easy to review",
      "Payment plans fit into the same workflow as statements and invoices",
      "Collections work is surfaced before it becomes end-of-day cleanup"
    ],
    patientWins: [
      "Simpler payment expectations after treatment is presented",
      "Clearer invoices and easier follow-up on remaining balances",
      "Less billing confusion after the clinical visit ends"
    ],
    metric: {
      value: "18%",
      label: "faster collections"
    },
    href: "/features/billing",
    icon: "billing"
  },
  {
    slug: "reports",
    label: "Dashboards & Reports",
    eyebrow: "Leadership visibility",
    title: "Reports that help operators act before the month is over",
    description:
      "Turn schedules, production, collections, and patient trends into daily operational signals that owners and managers can actually use.",
    teamWins: [
      "Revenue and production trends stay visible without exports",
      "Location and provider performance can be reviewed from one rhythm",
      "Daily dashboards highlight issues before they become month-end surprises"
    ],
    patientWins: [
      "Operational issues get corrected faster when leaders can see them early",
      "Teams have more capacity to focus on patient flow instead of spreadsheet work",
      "A steadier experience when the practice runs with clearer priorities"
    ],
    metric: {
      value: "Live",
      label: "operational visibility"
    },
    href: "/features/reports",
    icon: "report"
  }
];

function WorkflowIcon({
  kind,
  isActive
}: {
  kind: WorkflowShowcaseItem["icon"];
  isActive: boolean;
}) {
  const className = [
    "h-5 w-5",
    isActive ? "text-[#20366b]" : "text-[#7daab3]"
  ].join(" ");

  if (kind === "calendar") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M8 3v4" />
        <path d="M16 3v4" />
        <path d="M3 10h18" />
      </svg>
    );
  }

  if (kind === "message") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6A2.5 2.5 0 0 1 16.5 15H11l-4 4v-4H7.5A2.5 2.5 0 0 1 5 12.5Z" />
      </svg>
    );
  }

  if (kind === "clipboard") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="6" y="4" width="12" height="16" rx="2.5" />
        <path d="M9 4.5h6" />
        <path d="M9 9h6" />
        <path d="M9 13h6" />
      </svg>
    );
  }

  if (kind === "plan") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 6h14" />
        <path d="M5 12h8" />
        <path d="M5 18h6" />
        <circle cx="17" cy="12" r="3" />
        <path d="m18.9 14.2 2.6 2.6" />
      </svg>
    );
  }

  if (kind === "notes") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 4h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
        <path d="M14 4v5h5" />
        <path d="M9 13h6" />
        <path d="M9 17h4" />
      </svg>
    );
  }

  if (kind === "billing") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="5" width="16" height="14" rx="3" />
        <path d="M4 10h16" />
        <path d="M8 15h4" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 18h16" />
      <path d="M7 14v4" />
      <path d="M12 10v8" />
      <path d="M17 6v12" />
    </svg>
  );
}

function WorkflowPreview({ workflow }: { workflow: WorkflowShowcaseItem }) {
  if (workflow.slug === "appointments") {
    return (
      <div className="grid gap-3">
        <div className="rounded-[1.4rem] border border-[#dbe5ea] bg-[#f8fbfd] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">Today</p>
          <div className="mt-3 grid gap-2">
            {[
              "09:00 Implant consult",
              "10:30 Hygiene recall",
              "12:15 Crown prep"
            ].map((slot) => (
              <div key={slot} className="rounded-2xl bg-white px-3 py-2 text-sm font-medium text-[#243248] shadow-sm">
                {slot}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[1.4rem] bg-[#20366b] px-4 py-3 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffb067]">Waitlist ready</p>
          <p className="mt-2 text-sm leading-6 text-white/86">Two patients match the 3:00 PM opening.</p>
        </div>
      </div>
    );
  }

  if (workflow.slug === "communications") {
    return (
      <div className="grid gap-3">
        <div className="rounded-[1.4rem] border border-[#dbe5ea] bg-[#f8fbfd] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">Inbox</p>
          <div className="mt-3 grid gap-2">
            {[
              "Reminder sent · Crown seat",
              "Insurance question · Follow-up",
              "Recall outreach · Hygiene patient"
            ].map((message) => (
              <div key={message} className="rounded-2xl bg-white px-3 py-2 text-sm font-medium text-[#243248] shadow-sm">
                {message}
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-[1.3rem] bg-[#edf6f7] px-4 py-3">
            <p className="text-lg font-bold tracking-[-0.04em] text-[#20366b]">SMS</p>
            <p className="mt-1 text-xs leading-5 text-[#4f6376]">Reminder workflow</p>
          </div>
          <div className="rounded-[1.3rem] bg-[#fff4eb] px-4 py-3">
            <p className="text-lg font-bold tracking-[-0.04em] text-[#243248]">Secure</p>
            <p className="mt-1 text-xs leading-5 text-[#4f6376]">Two-way thread</p>
          </div>
        </div>
      </div>
    );
  }

  if (workflow.slug === "patients") {
    return (
      <div className="grid gap-3">
        <div className="rounded-[1.4rem] border border-[#dbe5ea] bg-[#f8fbfd] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">Patient Intake</p>
          <div className="mt-3 grid gap-2">
            {["Medical history", "Current medications", "Consent signed"].map((field) => (
              <div key={field} className="rounded-2xl border border-[#dde5ea] bg-white px-3 py-2.5 text-sm text-[#4f6376]">
                {field}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[1.4rem] bg-[#eef6fb] px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#20366b]">Record complete</p>
          <p className="mt-2 text-sm leading-6 text-[#4f6376]">Forms, chart, and documents are attached to the same profile.</p>
        </div>
      </div>
    );
  }

  if (workflow.slug === "treatment-plans") {
    return (
      <div className="grid gap-3">
        <div className="rounded-[1.4rem] border border-[#dbe5ea] bg-[#f8fbfd] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">Care Plan</p>
          <div className="mt-3 space-y-2">
            {[
              "Phase 1 · Diagnostics",
              "Phase 2 · Implant placement",
              "Phase 3 · Restoration"
            ].map((phase, index) => (
              <div key={phase} className="flex items-center justify-between rounded-2xl bg-white px-3 py-2 text-sm text-[#243248] shadow-sm">
                <span>{phase}</span>
                <span className="rounded-full bg-[#edf6f7] px-2 py-1 text-xs font-semibold text-[#20366b]">
                  {index === 0 ? "Active" : "Pending"}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[1.4rem] bg-[#fff4eb] px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f97316]">Estimate ready</p>
          <p className="mt-2 text-sm leading-6 text-[#4f6376]">$4,850 total with staged financial visibility.</p>
        </div>
      </div>
    );
  }

  if (workflow.slug === "clinical-notes") {
    return (
      <div className="grid gap-3">
        <div className="rounded-[1.4rem] border border-[#dbe5ea] bg-[#f8fbfd] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">Progress Note</p>
          <div className="mt-3 rounded-2xl bg-white px-4 py-3 text-sm leading-6 text-[#4f6376] shadow-sm">
            AI drafted summary from voice capture. Dentist review pending before final save.
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-[1.3rem] bg-[#20366b] px-4 py-3 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffb067]">Voice</p>
            <p className="mt-2 text-sm text-white/84">Draft capture</p>
          </div>
          <div className="rounded-[1.3rem] bg-[#edf6f7] px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#20366b]">Files</p>
            <p className="mt-2 text-sm text-[#4f6376]">Images attached</p>
          </div>
        </div>
      </div>
    );
  }

  if (workflow.slug === "billing") {
    return (
      <div className="grid gap-3">
        <div className="rounded-[1.4rem] border border-[#dbe5ea] bg-[#f8fbfd] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">Invoice Snapshot</p>
          <div className="mt-3 grid gap-2">
            {[
              "Patient balance · $425",
              "Payment plan · Active",
              "Insurance pending · $180"
            ].map((item) => (
              <div key={item} className="rounded-2xl bg-white px-3 py-2 text-sm font-medium text-[#243248] shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[1.4rem] bg-[#20366b] px-4 py-3 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffb067]">Collection view</p>
          <p className="mt-2 text-sm leading-6 text-white/86">Aging, invoices, and plans stay visible in one queue.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      <div className="rounded-[1.4rem] border border-[#dbe5ea] bg-[#f8fbfd] p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">Dashboard</p>
        <div className="mt-4 grid grid-cols-[repeat(4,minmax(0,1fr))] items-end gap-2">
          {["35%", "55%", "72%", "90%"].map((height, index) => (
            <div key={height} className="rounded-t-2xl bg-[#b8d4d9] px-2 pt-2">
              <div
                className={[
                  "w-full rounded-t-xl",
                  index === 3 ? "bg-[#f97316]" : "bg-[#20366b]"
                ].join(" ")}
                style={{ height }}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-[1.3rem] bg-[#edf6f7] px-4 py-3">
          <p className="text-lg font-bold tracking-[-0.04em] text-[#20366b]">Revenue</p>
          <p className="mt-1 text-xs leading-5 text-[#4f6376]">Daily pacing</p>
        </div>
        <div className="rounded-[1.3rem] bg-[#fff4eb] px-4 py-3">
          <p className="text-lg font-bold tracking-[-0.04em] text-[#243248]">Utilization</p>
          <p className="mt-1 text-xs leading-5 text-[#4f6376]">Chair efficiency</p>
        </div>
      </div>
    </div>
  );
}

function ValueList({
  title,
  items
}: {
  title: string;
  items: string[];
}) {
  return (
    <div>
      <h4 className="text-[1.8rem] font-semibold tracking-[-0.03em] text-[#243248]">{title}</h4>
      <div className="mt-5 grid gap-4">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-4">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f97316] text-white">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 4 4 10-10" />
              </svg>
            </span>
            <p className="text-base leading-7 text-[#3f4f61]">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PlatformWorkflowShowcase() {
  const [activeWorkflowSlug, setActiveWorkflowSlug] = useState(workflowShowcase[0].slug);
  const activeWorkflow =
    workflowShowcase.find((workflow) => workflow.slug === activeWorkflowSlug) ?? workflowShowcase[0];

  return (
    <div className="mt-10 overflow-hidden rounded-[3rem] border border-[#d6dfdd] bg-[linear-gradient(180deg,#ffffff_0%,#f3f7f6_100%)] p-5 shadow-[0_28px_90px_-58px_rgba(34,43,59,0.45)] md:p-8 lg:p-10">
      <div className="grid gap-4 lg:max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f97316]">
          Connected workflows
        </p>
        <h3 className="text-4xl font-extrabold tracking-[-0.05em] text-[#243248] md:text-6xl">
          One SmartDent workspace. Every critical workflow.
        </h3>
        <p className="max-w-3xl text-lg leading-8 text-[#5f6d7e]">
          Move from intake to schedules to billing and reporting without asking teams to bounce between disconnected tools.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.78fr_0.9fr_1.05fr] lg:items-center">
        <div className="grid gap-3">
          {workflowShowcase.map((workflow) => {
            const isActive = workflow.slug === activeWorkflow.slug;

            return (
              <button
                key={workflow.slug}
                type="button"
                onClick={() => setActiveWorkflowSlug(workflow.slug)}
                className={[
                  "group flex items-center justify-between rounded-[1.6rem] border px-5 py-4 text-left transition",
                  isActive
                    ? "border-[#9fc8cf] bg-[#b8d4d9]/80 text-[#20366b] shadow-[0_18px_35px_-28px_rgba(32,54,107,0.45)]"
                    : "border-[#d7e2e4] bg-white text-[#243248] hover:border-[#bfd4da] hover:bg-[#f9fcfd]"
                ].join(" ")}
                aria-pressed={isActive}
              >
                <span className="text-lg font-semibold tracking-[-0.02em]">{workflow.label}</span>
                <span
                  className={[
                    "inline-flex h-11 w-11 items-center justify-center rounded-full border transition",
                    isActive
                      ? "border-white/70 bg-white text-[#20366b]"
                      : "border-[#d8e5e7] bg-[#f4fafb] text-[#7daab3] group-hover:border-[#bfd4da]"
                  ].join(" ")}
                >
                  <WorkflowIcon kind={workflow.icon} isActive={isActive} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative flex justify-center">
          <div className="absolute left-8 top-12 h-28 w-28 rounded-full bg-[#b7d7da]/70 blur-3xl" />
          <div className="absolute bottom-10 right-8 h-32 w-32 rounded-full bg-[#ffd0ab]/60 blur-3xl" />

          <div className="relative w-full max-w-[22rem] rounded-[2.75rem] border border-[#d2dce1] bg-[#0d1d37] p-3 shadow-[0_32px_80px_-38px_rgba(13,29,55,0.6)]">
            <div className="rounded-[2.2rem] bg-white px-4 py-5">
              <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-[#dbe5ea]" />

              <div className="rounded-[1.9rem] border border-[#dbe5ea] bg-white px-4 py-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f97316]">
                    {activeWorkflow.label}
                  </p>
                  <span className="rounded-full bg-[#eef4f8] px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#20366b]">
                    {activeWorkflow.metric.value}
                  </span>
                </div>

                <div className="mt-5">
                  <WorkflowPreview workflow={activeWorkflow} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f97316]">
            {activeWorkflow.eyebrow}
          </p>
          <h3 className="mt-4 text-4xl font-extrabold leading-tight tracking-[-0.05em] text-[#243248] md:text-5xl">
            {activeWorkflow.title}
          </h3>
          <p className="mt-5 text-lg leading-8 text-[#5f6d7e]">{activeWorkflow.description}</p>

          <div className="mt-8 rounded-[1.75rem] border border-[#d7e2e4] bg-white px-5 py-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#20366b]">
              SmartDent signal
            </p>
            <p className="mt-2 text-base leading-7 text-[#4f6376]">
              {activeWorkflow.metric.value} {activeWorkflow.metric.label}
            </p>
          </div>

          <div className="mt-8 grid gap-8">
            <ValueList title="What your team gets:" items={activeWorkflow.teamWins} />
            <ValueList title="What patients notice:" items={activeWorkflow.patientWins} />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={activeWorkflow.href}
              className="inline-flex rounded-full border border-[#d7dfdc] bg-white px-5 py-3 text-sm font-semibold text-[#243248] transition hover:border-[#c5d6db] hover:bg-[#fff5ed]"
            >
              Explore this workflow
            </Link>
            <Link
              href="/schedule-demo"
              className="inline-flex rounded-full bg-[#f97316] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#fb8c3c]"
            >
              See it in a live demo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
