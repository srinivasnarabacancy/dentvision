import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MarketingFooter } from "@/components/layout/marketing-footer";
import { MarketingHeader } from "@/components/layout/marketing-header";
import {
  getMarketingFeaturePage,
  marketingFeaturePages
} from "@/lib/config/marketing-features";

type FeatureDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return marketingFeaturePages.map((feature) => ({
    slug: feature.slug
  }));
}

export function generateMetadata({ params }: FeatureDetailPageProps): Metadata {
  const feature = getMarketingFeaturePage(params.slug);

  if (!feature) {
    return {
      title: "Feature"
    };
  }

  return {
    title: feature.label,
    description: feature.description
  };
}

export default function FeatureDetailPage({ params }: FeatureDetailPageProps) {
  const feature = getMarketingFeaturePage(params.slug);

  if (!feature) {
    notFound();
  }

  const relatedFeatures = marketingFeaturePages.filter((item) => item.slug !== feature.slug).slice(0, 3);
  const workflowRoles = [
    { title: "Front Desk", description: feature.highlights[0] },
    { title: "Clinical Team", description: feature.highlights[1] },
    { title: "Practice Ops", description: feature.highlights[2] }
  ];

  return (
    <main className="min-h-screen bg-[#f6f7f5]">
      <MarketingHeader />

      <section className="relative overflow-hidden pb-16 pt-14 md:pb-20 md:pt-18">
        <div className="absolute inset-x-0 top-0 h-[74%] bg-[#b7d7da]" />
        <div className="pointer-events-none absolute bottom-[-8rem] left-1/2 h-[16rem] w-[140%] -translate-x-1/2 rounded-[100%] bg-[#f6f7f5]" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <div className="rounded-[3rem] bg-[#20366b] px-10 py-12 text-white shadow-[0_36px_90px_-52px_rgba(32,54,107,0.7)] lg:min-h-[40rem] lg:rounded-br-[7rem] lg:px-12 lg:py-16">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#ffb067]">
                {feature.eyebrow}
              </p>
              <h1 className="mt-5 text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-6xl">
                {feature.heroTitle}
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/82">
                {feature.description}
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{feature.intro}</p>

              <div className="mt-10 grid gap-3">
                {feature.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="rounded-[1.65rem] border border-white/12 bg-white/6 px-5 py-4 text-base leading-7 text-white/92 backdrop-blur-sm"
                  >
                    {highlight}
                  </div>
                ))}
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
              <div className="rounded-[3rem] bg-[#b7d7da] px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] lg:min-h-[42rem] lg:rounded-bl-[7rem] lg:px-6 lg:py-8">
                <div className="mx-auto max-w-3xl lg:-ml-12 xl:-ml-16">
                  <div className="rounded-[2.6rem] border border-[#e1e7e8] bg-white p-6 shadow-[0_28px_80px_-48px_rgba(34,43,59,0.45)] md:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f97316]">
                          Live workflow preview
                        </p>
                        <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-[#2f3337]">
                          {feature.label}
                        </h2>
                      </div>
                      <span className="rounded-full bg-[#eef4f8] px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-[#20366b]">
                        SmartDent Pro
                      </span>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                      {feature.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-[1.5rem] border border-[#d8e1e6] bg-[#f8fbfd] px-4 py-4"
                        >
                          <p className="text-2xl font-extrabold tracking-[-0.04em] text-[#20366b]">
                            {metric.value}
                          </p>
                          <p className="mt-1 text-sm leading-6 text-[#5f6d7e]">{metric.label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 grid gap-3">
                      {feature.highlights.map((highlight, index) => (
                        <div
                          key={highlight}
                          className="rounded-[1.55rem] border border-[#d8e1e6] bg-white px-5 py-4 shadow-[0_20px_50px_-42px_rgba(34,43,59,0.35)]"
                        >
                          <div className="flex items-start gap-4">
                            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#20366b] text-sm font-bold text-white">
                              {index + 1}
                            </div>
                            <div>
                              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f97316]">
                                Workflow step
                              </p>
                              <p className="mt-2 text-base leading-7 text-[#243248]">{highlight}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                      <div className="rounded-[1.75rem] bg-[#20366b] px-5 py-5 text-white">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ffb067]">
                          Connected workflows
                        </p>
                        <p className="mt-3 text-base leading-7 text-white/84">
                          This feature is designed to plug directly into billing, communication,
                          automation, and reporting so teams avoid disconnected steps.
                        </p>
                      </div>
                      <div className="rounded-[1.75rem] border border-[#d8e1e6] bg-[#f8fbfd] px-5 py-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#20366b]">
                          Practice ready
                        </p>
                        <p className="mt-3 text-base leading-7 text-[#5f6d7e]">
                          Structured for single-location teams today and multi-site operations as
                          your practice grows.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-5 md:grid-cols-3">
          {workflowRoles.map((role) => (
            <article
              key={role.title}
              className="rounded-[2rem] border border-[#d7dfdc] bg-white p-7 shadow-[0_24px_70px_-48px_rgba(34,43,59,0.4)]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f97316]">
                {role.title}
              </p>
              <p className="mt-4 text-xl font-semibold leading-8 text-[#243248]">
                {role.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f97316]">
              Related feature pages
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-[#243248] md:text-5xl">
              Explore more of the SmartDent suite
            </h2>
          </div>
          <Link href="/features" className="text-sm font-semibold text-[#243248] underline-offset-4 hover:underline">
            View all features
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {relatedFeatures.map((item) => (
            <Link
              key={item.slug}
              href={item.href}
              className="rounded-[2rem] border border-[#d7dfdc] bg-white p-7 shadow-[0_24px_70px_-48px_rgba(34,43,59,0.4)] transition hover:-translate-y-0.5 hover:border-[#c6d9de]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f97316]">
                {item.eyebrow}
              </p>
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[#243248]">
                {item.label}
              </h3>
              <p className="mt-3 text-base leading-7 text-[#5f6d7e]">{item.navDescription}</p>
            </Link>
          ))}
        </div>
      </section>

      <MarketingFooter />
    </main>
  );
}
