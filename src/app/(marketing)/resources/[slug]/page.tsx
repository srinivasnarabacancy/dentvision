import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MarketingFooter } from "@/components/layout/marketing-footer";
import { MarketingHeader } from "@/components/layout/marketing-header";
import { ResourceLibraryCard } from "@/components/marketing/resource-library-card";
import {
  formatMarketingResourceDate,
  getMarketingResource,
  getMarketingResourceTopicLabel,
  getMarketingResourceTypeLabel,
  getRelatedMarketingResources,
  isPlayableMarketingResource,
  marketingResources
} from "@/lib/config/marketing-resources";

type ResourceDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return marketingResources.map((resource) => ({
    slug: resource.slug
  }));
}

export function generateMetadata({ params }: ResourceDetailPageProps): Metadata {
  const resource = getMarketingResource(params.slug);

  if (!resource) {
    return {
      title: "Resource"
    };
  }

  return {
    title: resource.title,
    description: resource.description
  };
}

export default function ResourceDetailPage({ params }: ResourceDetailPageProps) {
  const resource = getMarketingResource(params.slug);

  if (!resource) {
    notFound();
  }

  const relatedResources = getRelatedMarketingResources(resource);
  const isPlayable = isPlayableMarketingResource(resource);

  return (
    <main className="min-h-screen bg-[#f6f7f5]">
      <MarketingHeader />

      <section className="relative overflow-hidden pb-16 pt-14 md:pb-20 md:pt-18">
        <div className="absolute inset-x-0 top-0 h-[74%] bg-[#b7d7da]" />
        <div className="pointer-events-none absolute bottom-[-8rem] left-1/2 h-[16rem] w-[140%] -translate-x-1/2 rounded-[100%] bg-[#f6f7f5]" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <div className="rounded-[3rem] bg-[#20366b] px-10 py-12 text-white shadow-[0_36px_90px_-52px_rgba(32,54,107,0.7)] lg:min-h-[40rem] lg:rounded-br-[7rem] lg:px-12 lg:py-16">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-white/78">
                <Link href="/resources" className="hover:text-white">
                  Resources
                </Link>
                <span>/</span>
                <span>{getMarketingResourceTypeLabel(resource.type)}</span>
              </div>

              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.32em] text-[#ffb067]">
                {getMarketingResourceTypeLabel(resource.type)}
              </p>
              <h1 className="mt-5 text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-6xl">
                {resource.title}
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/82">
                {resource.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {resource.topics.map((topic) => (
                  <Link
                    key={topic}
                    href={`/resources?topic=${topic}`}
                    className="rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm font-semibold text-white/84 transition hover:bg-white/12"
                  >
                    {getMarketingResourceTopicLabel(topic)}
                  </Link>
                ))}
              </div>

              <div className="mt-10 grid gap-3">
                {resource.takeaways.map((takeaway) => (
                  <div
                    key={takeaway}
                    className="rounded-[1.65rem] border border-white/12 bg-white/6 px-5 py-4 text-base leading-7 text-white/92 backdrop-blur-sm"
                  >
                    {takeaway}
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
                  href="/resources"
                  className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Browse library
                </Link>
              </div>
            </div>

            <div className="relative lg:pt-10">
              <div className="rounded-[3rem] bg-[#b7d7da] px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] lg:min-h-[42rem] lg:rounded-bl-[7rem] lg:px-6 lg:py-8">
                <div className="mx-auto max-w-3xl lg:-ml-12 xl:-ml-16">
                  <div className="rounded-[2.6rem] border border-[#e1e7e8] bg-white p-6 shadow-[0_28px_80px_-48px_rgba(34,43,59,0.45)] md:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f97316]">
                          Published
                        </p>
                        <p className="mt-2 text-lg font-semibold text-[#243248]">
                          {formatMarketingResourceDate(resource.publishedAt)}
                        </p>
                      </div>
                      <span className="rounded-full bg-[#eef4f8] px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-[#20366b]">
                        {isPlayable ? "Watch Resource" : "Read Resource"}
                      </span>
                    </div>

                    <div className="mt-6 overflow-hidden rounded-[2rem] border border-[#d8e1e6] bg-[#09172d]">
                      {isPlayable ? (
                        <video
                          className="aspect-video w-full object-cover"
                          controls
                          autoPlay
                          playsInline
                          preload="auto"
                          muted
                        >
                          <source src={resource.videoSrc ?? "/videos/clinic-demo.mp4"} type="video/mp4" />
                        </video>
                      ) : (
                        <div className={`relative aspect-video bg-gradient-to-br ${resource.cardGradient}`}>
                          <div className="absolute inset-5 rounded-[1.8rem] border border-white/70 bg-white/68 backdrop-blur-sm" />
                          <div className="absolute left-8 top-8 right-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f97316]">
                              {resource.artEyebrow}
                            </p>
                            <h2 className="mt-4 max-w-xl text-4xl font-extrabold leading-tight tracking-[-0.05em] text-[#243248]">
                              {resource.artTitle}
                            </h2>
                            <p className="mt-4 max-w-xl text-base leading-7 text-[#4d6176]">
                              SmartDent teams use this resource to align operations, clinical
                              workflows, and reporting decisions around a shared playbook.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                      {resource.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-[1.5rem] border border-[#d8e1e6] bg-[#f8fbfd] px-4 py-4"
                        >
                          <p className="text-2xl font-extrabold tracking-[-0.04em] text-[#20366b]">
                            {stat.value}
                          </p>
                          <p className="mt-1 text-sm leading-6 text-[#5f6d7e]">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 rounded-[1.75rem] border border-[#d8e1e6] bg-[#f8fbfd] px-5 py-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#20366b]">
                        Best fit
                      </p>
                      <p className="mt-3 text-base leading-7 text-[#5f6d7e]">{resource.audience}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.84fr]">
          <article className="rounded-[2.4rem] border border-[#d7dfdc] bg-white p-8 shadow-[0_24px_70px_-48px_rgba(34,43,59,0.4)] md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f97316]">
              What teams use this for
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-[#243248]">
              Turn the resource into action inside the practice
            </h2>
            <p className="mt-5 text-base leading-8 text-[#5f6d7e]">
              This {getMarketingResourceTypeLabel(resource.type).toLowerCase()} is designed to help
              dental teams connect patient workflow decisions with the operational systems behind
              them. In SmartDent Pro, that usually means cleaner handoffs between clinical teams,
              billing, and practice operations.
            </p>

            <div className="mt-8 grid gap-4">
              {resource.takeaways.map((takeaway, index) => (
                <div
                  key={takeaway}
                  className="rounded-[1.65rem] border border-[#d8e1e6] bg-[#f8fbfd] px-5 py-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#20366b] text-sm font-bold text-white">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f97316]">
                        Operational takeaway
                      </p>
                      <p className="mt-2 text-base leading-7 text-[#243248]">{takeaway}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <aside className="grid gap-5">
            <div className="rounded-[2.4rem] border border-[#d7dfdc] bg-white p-7 shadow-[0_24px_70px_-48px_rgba(34,43,59,0.4)]">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f97316]">
                Library context
              </p>
              <div className="mt-5 grid gap-4">
                <div className="rounded-[1.5rem] bg-[#f8fbfd] px-5 py-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#20366b]">
                    Format
                  </p>
                  <p className="mt-2 text-base font-semibold text-[#243248]">
                    {getMarketingResourceTypeLabel(resource.type)}
                  </p>
                </div>
                <div className="rounded-[1.5rem] bg-[#f8fbfd] px-5 py-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#20366b]">
                    Topics
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {resource.topics.map((topic) => (
                      <Link
                        key={topic}
                        href={`/resources?topic=${topic}`}
                        className="rounded-full border border-[#dce4e7] bg-white px-3 py-1.5 text-xs font-semibold text-[#4f6073] transition hover:border-[#c5d6db]"
                      >
                        {getMarketingResourceTopicLabel(topic)}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="rounded-[1.5rem] bg-[#20366b] px-5 py-5 text-white">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#ffb067]">
                    Want the workflow in action?
                  </p>
                  <p className="mt-3 text-base leading-7 text-white/84">
                    Book a SmartDent walkthrough to see how this workflow fits into scheduling,
                    patient records, billing, and reporting.
                  </p>
                  <Link
                    href="/schedule-demo"
                    className="mt-5 inline-flex rounded-full bg-[#f97316] px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-[#fb8c3c]"
                  >
                    Request a demo
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f97316]">
              Related resources
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-[#243248] md:text-5xl">
              Keep exploring the SmartDent library
            </h2>
          </div>
          <Link href="/resources" className="text-sm font-semibold text-[#243248] underline-offset-4 hover:underline">
            View full library
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {relatedResources.map((item) => (
            <ResourceLibraryCard key={item.slug} resource={item} />
          ))}
        </div>
      </section>

      <MarketingFooter />
    </main>
  );
}
