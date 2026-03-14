import type { Metadata } from "next";
import Link from "next/link";

import { MarketingFooter } from "@/components/layout/marketing-footer";
import { MarketingHeader } from "@/components/layout/marketing-header";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { marketingFaqs } from "@/lib/config/marketing-faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about SmartDent Pro, including migration, access, implementation, reminders, and multi-location workflows."
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-[#f6f7f5]">
      <MarketingHeader />

      <section className="relative overflow-hidden pb-20 pt-14 md:pb-24 md:pt-20">
        <div className="absolute inset-x-0 top-0 h-[76%] bg-[#b7d7da]" />
        <div className="pointer-events-none absolute bottom-[-8.5rem] left-1/2 h-[17rem] w-[140%] -translate-x-1/2 rounded-[100%] bg-[#f6f7f5]" />

        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <h1 className="mt-8 text-5xl font-extrabold tracking-[-0.05em] text-[#2d3238] md:mt-12 md:text-7xl">
            FAQs
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-extrabold leading-[0.96] tracking-[-0.05em] text-[#2d3238] md:text-7xl">
            We like your questions.
            <br />
            You&apos;ll love our answers.
          </h2>
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-[#5f6d7e]">
            SmartDent Pro is being shaped for modern dental teams, so these are the questions we
            hear most often around migration, access, reminders, onboarding, and secure multi-site
            operations.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-5xl">
          <FaqAccordion items={marketingFaqs} />
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2.4rem] border border-[#d7dfdc] bg-white p-8 shadow-[0_24px_70px_-48px_rgba(34,43,59,0.4)] md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f97316]">
              Still need help?
            </p>
            <h3 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] text-[#243248] md:text-4xl">
              Walk through your questions with a SmartDent workflow demo
            </h3>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#5f6d7e]">
              If you want to see how scheduling, billing, communications, records, and reporting
              fit together in practice, the fastest path is a tailored walkthrough.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/schedule-demo"
                className="inline-flex rounded-full bg-[#f97316] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#fb8c3c]"
              >
                Schedule Demo
              </Link>
              <Link
                href="/resources"
                className="inline-flex rounded-full border border-[#d7dfdc] bg-white px-5 py-3 text-sm font-semibold text-[#243248] transition hover:border-[#c5d6db] hover:bg-[#fff5ed]"
              >
                Explore Resources
              </Link>
            </div>
          </div>

          <div className="rounded-[2.4rem] bg-[#243248] p-8 text-white shadow-[0_28px_90px_-58px_rgba(34,43,59,0.58)] md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ffb067]">
              Typical topics
            </p>
            <div className="mt-6 grid gap-3">
              {[
                "Data conversion and migration planning",
                "Multi-location access and reporting visibility",
                "Email and SMS reminder workflows",
                "Role-based permissions and audit readiness"
              ].map((topic) => (
                <div
                  key={topic}
                  className="rounded-[1.55rem] border border-white/10 bg-white/6 px-5 py-4 text-base leading-7 text-white/88"
                >
                  {topic}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </main>
  );
}
