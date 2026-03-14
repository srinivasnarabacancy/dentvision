import type { Metadata } from "next";
import Link from "next/link";

import { MarketingFooter } from "@/components/layout/marketing-footer";
import { MarketingHeader } from "@/components/layout/marketing-header";
import { marketingFeaturePages } from "@/lib/config/marketing-features";

export const metadata: Metadata = {
  title: "Features",
  description: "Explore SmartDent Pro feature pages for scheduling, billing, records, and more."
};

export default function FeaturesOverviewPage() {
  return (
    <main className="min-h-screen bg-[#f6f7f5]">
      <MarketingHeader />

      <section className="relative overflow-hidden pb-16 pt-14 md:pb-20 md:pt-18">
        <div className="absolute inset-x-0 top-0 h-[74%] bg-[#b7d7da]" />
        <div className="pointer-events-none absolute bottom-[-8rem] left-1/2 h-[16rem] w-[140%] -translate-x-1/2 rounded-[100%] bg-[#f6f7f5]" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <div className="rounded-[3rem] bg-[#20366b] px-10 py-12 text-white shadow-[0_36px_90px_-52px_rgba(32,54,107,0.7)] lg:min-h-[36rem] lg:rounded-br-[7rem] lg:px-12 lg:py-16">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#ffb067]">
                Feature Library
              </p>
              <h1 className="mt-5 text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-6xl">
                See how each SmartDent module supports the day-to-day practice
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/82">
                Explore feature pages for patient records, scheduling, billing, insurance, analytics,
                and the digital patient experience. Each module page shows how the workflow fits
                into a modern dental operation.
              </p>

              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/10 px-5 py-4 text-sm font-semibold text-white/90">
                  Marketing-ready feature pages for every core module
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/10 px-5 py-4 text-sm font-semibold text-white/90">
                  Smooth handoff into schedule-demo and pricing flows
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/10 px-5 py-4 text-sm font-semibold text-white/90">
                  Dental-specific messaging grounded in practice operations
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/10 px-5 py-4 text-sm font-semibold text-white/90">
                  Built to scale into a richer resource and SEO structure later
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/schedule-demo"
                  className="rounded-full bg-[#f97316] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#fb8c3c]"
                >
                  Schedule Demo
                </Link>
                <Link
                  href="/pricing"
                  className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  View Pricing
                </Link>
              </div>
            </div>

            <div className="relative lg:pt-10">
              <div className="rounded-[3rem] bg-[#b7d7da] px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] lg:min-h-[36rem] lg:rounded-bl-[7rem] lg:px-6 lg:py-8">
                <div className="mx-auto max-w-3xl lg:-ml-12 xl:-ml-16">
                  <div className="rounded-[2.5rem] border border-[#e1e7e8] bg-white p-6 shadow-[0_28px_80px_-48px_rgba(34,43,59,0.45)] md:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f97316]">
                          Product map
                        </p>
                        <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-[#2f3337]">
                          Explore every feature in context
                        </h2>
                      </div>
                      <span className="rounded-full bg-[#eef4f8] px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-[#20366b]">
                        {marketingFeaturePages.length} feature pages
                      </span>
                    </div>

                    <div className="mt-6 grid gap-3 md:grid-cols-2">
                      {marketingFeaturePages.map((feature) => (
                        <Link
                          key={feature.slug}
                          href={feature.href}
                          className="rounded-[1.5rem] border border-[#d8e1e6] bg-[#f8fbfd] px-5 py-4 transition hover:border-[#9fc4cf] hover:bg-white"
                        >
                          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f97316]">
                            {feature.eyebrow}
                          </p>
                          <p className="mt-3 text-lg font-semibold leading-7 text-[#243248]">
                            {feature.label}
                          </p>
                          <p className="mt-2 text-sm leading-6 text-[#5f6d7e]">
                            {feature.navDescription}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </main>
  );
}
