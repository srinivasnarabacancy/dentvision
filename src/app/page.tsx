import Link from "next/link";

import { MarketingFooter } from "@/components/layout/marketing-footer";
import { MarketingHeader } from "@/components/layout/marketing-header";
import { ResourceVideoGallery } from "@/components/marketing/resource-video-gallery";
import { featuredModuleKeys, moduleBlueprints } from "@/lib/config/modules";

const serviceCards = [
  {
    title: "Implementation & migration",
    description: "Move charts, schedules, documents, and patient records from legacy systems with a cleaner rollout."
  },
  {
    title: "Team training & enablement",
    description: "Give front desk, dentists, and operations teams role-aware onboarding built around daily workflows."
  },
  {
    title: "Revenue cycle acceleration",
    description: "Improve collections, claims follow-up, and patient billing experiences without extra administrative drag."
  }
];

const audienceCards = [
  {
    title: "Single-location practices",
    description: "Move scheduling, charting, billing, and patient engagement into one cloud workspace."
  },
  {
    title: "Growing dental groups",
    description: "Standardize operations, reporting, and staffing across locations without spreadsheet drift."
  },
  {
    title: "Specialty clinics",
    description: "Support treatment plans, insurance workflows, and documentation for complex patient journeys."
  }
];

const companyStats = [
  { value: "12", label: "core modules across practice operations" },
  { value: "4", label: "role-based access groups ready for RBAC" },
  { value: "6", label: "AI and automation services mapped into Supabase" }
];

const platformSignals = [
  "Cloud scheduling and calendars",
  "Integrated billing and claims",
  "Secure records and document uploads",
  "AI-driven notes and optimization"
];

const mobileFeatures = [
  "Provider day view with appointment alerts",
  "Patient confirmations and reminder actions",
  "Task follow-up for staff and front desk coordination"
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f6f7f5]">
      <MarketingHeader />

      <section className="relative overflow-hidden bg-[#b6d2d5] pb-44 pt-16 md:pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.3),transparent_18%),radial-gradient(circle_at_12%_22%,rgba(255,255,255,0.24),transparent_18%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="max-w-2xl pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#f97316]">
              Welcome to the SmartDent knowledge hub
            </p>
            <h1 className="mt-5 text-5xl font-extrabold leading-[0.94] tracking-[-0.05em] text-[#2d3238] md:text-7xl">
              Welcome to the
              <br />
              SmartDent Resource
              <br />
              Center
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[#344556]">
              Explore case studies, workflow guides, and customer stories from dental teams using
              SmartDent Pro to modernize scheduling, billing, patient communication, and clinical operations.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/schedule-demo"
                className="rounded-full bg-[#f97316] px-6 py-3 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-[#fb8c3c]"
              >
                Schedule Demo
              </Link>
              <Link
                href="/resources"
                className="rounded-full border border-[#7ea6a8] bg-white/75 px-6 py-3 text-sm font-semibold text-[#243248] backdrop-blur-sm"
              >
                Explore Resources
              </Link>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {platformSignals.map((signal) => (
                <div
                  key={signal}
                  className="rounded-full border border-white/60 bg-white/55 px-4 py-3 text-sm font-semibold text-[#334454] backdrop-blur-sm"
                >
                  {signal}
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:justify-self-end">
            <div className="relative rounded-[2.75rem] border-[3px] border-white/75 bg-[linear-gradient(135deg,#0f2d67_0%,#155291_45%,#47bddb_100%)] p-5 shadow-[0_32px_80px_-36px_rgba(21,53,109,0.55)]">
              <div className="relative overflow-hidden rounded-[2.25rem] border border-white/30 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_24%),radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_22%),linear-gradient(135deg,rgba(8,27,72,0.34),rgba(50,164,203,0.08))] px-7 py-8 backdrop-blur-sm">
                <div className="absolute left-8 top-5 h-16 w-16 rounded-full border-2 border-[#fbbf24] bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.65),rgba(255,255,255,0.12)_70%)]" />
                <div className="absolute left-20 top-9 h-14 w-14 rounded-full border-2 border-[#fbbf24] bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.55),rgba(255,255,255,0.1)_70%)]" />

                <div className="relative ml-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                  <div className="h-0 w-0 border-b-[12px] border-l-[18px] border-t-[12px] border-b-transparent border-l-white border-t-transparent pl-1" />
                </div>

                <div className="mt-10 max-w-lg">
                  <p className="inline-flex rounded-full bg-white/14 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                    Ultimate Cloud-Based Platform
                  </p>
                  <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-[-0.04em] text-white md:text-[3.25rem]">
                    Practice management software for modern dental groups
                  </h2>
                  <p className="mt-4 text-lg leading-7 text-white/82">
                    Multi-location dashboards, patient workflows, billing, claims, and AI automation in one cloud-native platform.
                  </p>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {companyStats.map((item) => (
                    <article key={item.label} className="rounded-[1.5rem] bg-white/12 p-4 text-white">
                      <p className="text-3xl font-bold tracking-[-0.04em]">{item.value}</p>
                      <p className="mt-2 text-sm leading-6 text-white/78">{item.label}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="absolute -bottom-6 right-4 h-36 w-36 rounded-full bg-[#ff8d22] shadow-[0_20px_50px_-22px_rgba(249,115,22,0.9)] md:-bottom-8 md:right-5 md:h-44 md:w-44">
                <div className="relative flex h-full items-center justify-center">
                  <div className="absolute inset-4 rounded-full bg-white/25" />
                  <div className="absolute inset-8 rounded-full bg-[#ffd2a0]" />
                  <div className="relative text-center text-slate-950">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em]">Live</p>
                    <p className="mt-2 text-2xl font-bold">Demo</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -left-4 top-8 hidden h-24 w-24 rounded-full bg-white/35 blur-sm md:block" />
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-[-9rem] left-1/2 h-[18rem] w-[140%] -translate-x-1/2 rounded-[100%] bg-[#f6f7f5]" />
      </section>

      <section id="knowledge-hub" className="relative z-10 -mt-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div id="resources">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f97316]">
                Resource collection
              </p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] text-[#243248] md:text-5xl">
                Learn from real dental operators and modern workflows
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-[#5f6d7e]">
              Explore customer stories, product walkthroughs, and operational playbooks tailored to
              growing dental teams adopting SmartDent Pro.
            </p>
          </div>

          <div className="mb-8 flex justify-end">
            <Link
              href="/resources"
              className="inline-flex rounded-full border border-[#d5dfdd] bg-white px-5 py-3 text-sm font-semibold text-[#243248] transition hover:border-[#c5d6db] hover:bg-[#fff5ed]"
            >
              Browse full library
            </Link>
          </div>

          <ResourceVideoGallery />
        </div>
      </section>

      <section
        id="features"
        className="scroll-mt-28 border-y border-[#d7dfdc] bg-white transition-colors duration-500 [&:target]:bg-[#eef7f8] [&:target_article]:border-[#c7d8dd] [&:target_article]:bg-white"
      >
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f97316]">
                Core modules
              </p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] text-[#243248] md:text-5xl">
                A production-ready foundation for dental SaaS
              </h2>
            </div>
            <Link
              href="/pricing"
              className="text-sm font-semibold text-[#243248] underline-offset-4 hover:underline"
            >
              View pricing
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredModuleKeys.map((moduleKey) => {
              const module = moduleBlueprints[moduleKey];

              return (
                <article
                  key={module.slug}
                  className="rounded-[2rem] border border-[#d5dfdd] bg-[#f8fbfa] p-7 shadow-[0_20px_60px_-44px_rgba(34,43,59,0.4)] transition-colors duration-500"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f97316]">
                    {module.slug}
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold text-[#243248]">{module.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#5e6b7d]">{module.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="services"
        className="scroll-mt-28 border-y border-[#d7dfdc] bg-white transition-colors duration-500 [&:target]:bg-[#eef7f8] [&:target_article]:border-[#c7d8dd] [&:target_article]:bg-white"
      >
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f97316]">
                Services
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-[#243248] md:text-5xl">
                Support layers around the software, not just the software itself
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-[#5f6d7e]">
              SmartDent Pro combines software, rollout support, and revenue operations guidance so
              growing practices can modernize without taking on unnecessary implementation risk.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {serviceCards.map((card) => (
              <article key={card.title} className="rounded-[2rem] border border-[#d5dfdd] bg-[#f8fbfa] p-7">
                <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#243248]">{card.title}</h3>
                <p className="mt-3 text-base leading-7 text-[#5f6d7e]">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="smartdent-mobile" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 rounded-[2.75rem] bg-[#243248] px-8 py-10 text-white md:px-12 md:py-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#ffb17b]">
              New SmartDent Mobile
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">
              Keep the schedule, tasks, and follow-up work close at hand
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/76">
              Give dentists, staff, and front-desk teams a fast mobile experience for same-day
              visibility, reminder actions, and patient workflow coordination.
            </p>
            <div className="mt-8 grid gap-3">
              {mobileFeatures.map((item) => (
                <div key={item} className="rounded-full bg-white/10 px-4 py-3 text-sm font-semibold text-white/90">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="mx-auto w-full max-w-[14rem] rounded-[2.4rem] border border-white/10 bg-[#171f2c] p-3 shadow-lg">
              <div className="rounded-[2rem] bg-white p-4 text-[#243248]">
                <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-[#dbe6ef]" />
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f97316]">
                  Today
                </p>
                <h3 className="mt-3 text-lg font-bold">10 Appointments</h3>
                <div className="mt-5 space-y-3">
                  <div className="rounded-2xl bg-[#f5f8fb] p-3 text-sm">09:00 Implant consult</div>
                  <div className="rounded-2xl bg-[#f5f8fb] p-3 text-sm">10:30 Root canal follow-up</div>
                  <div className="rounded-2xl bg-[#f97316] p-3 text-sm font-semibold text-slate-950">
                    3 reminders pending
                  </div>
                </div>
              </div>
            </article>

            <article className="mx-auto w-full max-w-[14rem] rounded-[2.4rem] border border-white/10 bg-[#171f2c] p-3 shadow-lg sm:translate-y-8">
              <div className="rounded-[2rem] bg-white p-4 text-[#243248]">
                <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-[#dbe6ef]" />
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f97316]">
                  Tasks
                </p>
                <h3 className="mt-3 text-lg font-bold">Front desk follow-up</h3>
                <div className="mt-5 space-y-3">
                  <div className="rounded-2xl bg-[#f5f8fb] p-3 text-sm">Verify insurance eligibility</div>
                  <div className="rounded-2xl bg-[#f5f8fb] p-3 text-sm">Offer waitlist opening</div>
                  <div className="rounded-2xl bg-[#e6f5ef] p-3 text-sm font-semibold text-[#166534]">
                    Collections queue updated
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="who-we-serve" className="border-y border-[#d7dfdc] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f97316]">
                Who we serve
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-[#243248] md:text-5xl">
                Built for the way dental teams really work
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#5f6d7e]">
                SmartDent Pro is designed for front-desk teams, dentists, admins, and multi-site
                operators who need fewer disconnected systems and more operational clarity.
              </p>
            </div>

            <div className="grid gap-5">
              {audienceCards.map((card) => (
                <article
                  key={card.title}
                  className="rounded-[2rem] border border-[#d5dfdd] bg-[#f8fbfa] p-7"
                >
                  <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#243248]">{card.title}</h3>
                  <p className="mt-3 text-base leading-7 text-[#5f6d7e]">{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="ai-suite" className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-[2.75rem] bg-[#2d2d31] px-8 py-10 text-white md:px-12 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f6a15b]">
            AI Suite
          </p>
          <div className="mt-5 grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <h2 className="text-4xl font-semibold md:text-5xl">
                AI workflows that support teams, not replace them
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78">
                Summarize clinical notes, optimize schedules, flag patient risk signals, and
                support patient messaging with tightly scoped, role-aware AI services.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[1.75rem] bg-white/8 p-5">
                <p className="text-sm font-semibold text-white">Clinical summary assistant</p>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  Converts voice or draft notes into concise, review-ready summaries.
                </p>
              </div>
              <div className="rounded-[1.75rem] bg-white/8 p-5">
                <p className="text-sm font-semibold text-white">Scheduling optimization</p>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  Suggests better slot usage, waitlist offers, and staffing alignment.
                </p>
              </div>
              <div className="rounded-[1.75rem] bg-white/8 p-5">
                <p className="text-sm font-semibold text-white">Patient support chatbot</p>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  Handles common patient questions and routes sensitive requests safely.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="company" className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-8 rounded-[2.5rem] border border-[#d5dfdd] bg-white p-8 md:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f97316]">
              Company
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-[#243248] md:text-5xl">
              Serious healthcare software, presented with trust and clarity
            </h2>
          </div>
          <p className="text-lg leading-8 text-[#5f6d7e]">
            SmartDent Pro is designed to feel established, trustworthy, and operationally serious:
            the kind of software partner dental groups want when patient workflows, revenue, and
            compliance all matter at the same time.
          </p>
        </div>
      </section>

      <MarketingFooter />
    </main>
  );
}
