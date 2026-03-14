import type { Metadata } from "next";

import { DemoRequestForm } from "@/components/marketing/demo-request-form";
import { MarketingFooter } from "@/components/layout/marketing-footer";
import { MarketingHeader } from "@/components/layout/marketing-header";

const demoHighlights = [
  "Walk through live scheduling, charting, billing, and patient messaging workflows.",
  "See how multi-location practices standardize staff operations and reporting.",
  "Review SmartDent AI tools for notes, reminders, and operational optimization."
];

const differentiators = [
  {
    title: "Built for dental operations",
    description:
      "From treatment plans and insurance claims to inventory and secure records, every workflow is shaped around dental teams."
  },
  {
    title: "Cloud-native from day one",
    description:
      "Run front desk, providers, billing, and patient engagement in one browser-based workspace without local server dependency."
  },
  {
    title: "Ready for growth",
    description:
      "Support single offices, specialty clinics, and multi-location groups with role-based access and centralized oversight."
  }
];

export const metadata: Metadata = {
  title: "Schedule Demo",
  description:
    "Request a personalized SmartDent Pro demo for your dental practice management workflows."
};

export default function ScheduleDemoPage() {
  return (
    <main className="min-h-screen bg-[#f6f7f5]">
      <MarketingHeader />

      <section className="relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-16">
        <div className="absolute inset-x-0 top-0 h-[72%] bg-[#b7d7da]" />
        <div className="pointer-events-none absolute bottom-[-8rem] left-1/2 h-[16rem] w-[140%] -translate-x-1/2 rounded-[100%] bg-[#f6f7f5]" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
            <div className="rounded-[3rem] bg-[#20366b] px-10 py-12 text-white shadow-[0_36px_90px_-52px_rgba(32,54,107,0.7)] lg:min-h-[560px] lg:rounded-br-[7rem] lg:px-12 lg:py-16">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#ffb067]">
                Guided Product Tour
              </p>
              <h1 className="mt-5 text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-6xl">
                See the SmartDent
                <br />
                workflow difference
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-white/82">
                Book a personalized walkthrough of scheduling, billing, patient communication,
                clinical documentation, and multi-location operations in one modern workspace.
              </p>

              <div className="mt-10 grid gap-4">
                {demoHighlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="rounded-[1.65rem] border border-white/12 bg-white/6 px-5 py-4 text-base leading-7 text-white/92 backdrop-blur-sm"
                  >
                    {highlight}
                  </div>
                ))}
              </div>

              <div className="mt-10 inline-flex rounded-full border border-white/15 bg-white/8 px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
                30-minute tailored demo
              </div>
            </div>

            <div className="relative lg:pt-10">
              <div className="rounded-[3rem] bg-[#b7d7da] px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] lg:min-h-[660px] lg:rounded-bl-[7rem] lg:px-6 lg:py-8">
                <div className="mx-auto max-w-2xl lg:-ml-16 xl:-ml-20">
                  <DemoRequestForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f97316]">
            What Sets Us Apart
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.05em] text-[#2d3238] md:text-6xl">
            A modern dental platform with room to scale
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {differentiators.map((item) => (
            <article
              key={item.title}
              className="rounded-[2rem] border border-[#d7dfdc] bg-white p-7 shadow-[0_24px_70px_-48px_rgba(34,43,59,0.4)]"
            >
              <h3 className="text-2xl font-semibold tracking-[-0.03em] text-[#243248]">
                {item.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-[#5f6d7e]">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <MarketingFooter />
    </main>
  );
}
