import type { Metadata } from "next";
import Link from "next/link";

import { MarketingFooter } from "@/components/layout/marketing-footer";
import { MarketingHeader } from "@/components/layout/marketing-header";
import { ResourceLibraryCard } from "@/components/marketing/resource-library-card";
import {
  getFilteredMarketingResources,
  getMarketingResourceTopicLabel,
  getMarketingResourceTypeLabel,
  isMarketingResourceTopic,
  isMarketingResourceType,
  marketingResources,
  marketingResourceTopics,
  marketingResourceTypes,
  type MarketingResourceTopic,
  type MarketingResourceType,
  type MarketingResourceTypeTab
} from "@/lib/config/marketing-resources";

export const metadata: Metadata = {
  title: "Resources",
  description: "Browse SmartDent Pro videos, blogs, guides, and case studies for modern dental teams."
};

type ResourcesPageProps = {
  searchParams?: {
    topic?: string | string[];
    type?: string | string[];
  };
};

function getSingleSearchParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

function buildResourcesHref(filters?: {
  topic?: MarketingResourceTopic;
  type?: MarketingResourceTypeTab;
}) {
  const params = new URLSearchParams();

  if (filters?.topic) {
    params.set("topic", filters.topic);
  }

  if (filters?.type && filters.type !== "all") {
    params.set("type", filters.type);
  }

  const query = params.toString();

  return query ? `/resources?${query}` : "/resources";
}

export default function ResourcesPage({ searchParams }: ResourcesPageProps) {
  const typeParam = getSingleSearchParam(searchParams?.type);
  const topicParam = getSingleSearchParam(searchParams?.topic);

  const activeType: MarketingResourceTypeTab =
    typeParam && (typeParam === "all" || isMarketingResourceType(typeParam)) ? typeParam : "all";
  const activeTopic: MarketingResourceTopic | undefined =
    topicParam && isMarketingResourceTopic(topicParam) ? topicParam : undefined;

  const filteredResources = getFilteredMarketingResources({
    type: activeType === "all" ? undefined : (activeType as MarketingResourceType),
    topic: activeTopic
  });

  const visibleTopicSet = new Set(filteredResources.flatMap((resource) => resource.topics));
  const selectedFilterLabel =
    activeTopic && activeType !== "all"
      ? `${getMarketingResourceTopicLabel(activeTopic)} · ${getMarketingResourceTypeLabel(activeType as MarketingResourceType)}`
      : activeTopic
        ? getMarketingResourceTopicLabel(activeTopic)
        : activeType !== "all"
          ? getMarketingResourceTypeLabel(activeType as MarketingResourceType)
          : "All SmartDent resource content";

  const allTypeCounts = marketingResourceTypes.reduce<Record<string, number>>((accumulator, type) => {
    if (type.slug === "all") {
      accumulator[type.slug] = activeTopic
        ? marketingResources.filter((resource) => resource.topics.includes(activeTopic)).length
        : marketingResources.length;

      return accumulator;
    }

    accumulator[type.slug] = activeTopic
      ? marketingResources.filter(
          (resource) => resource.type === type.slug && resource.topics.includes(activeTopic)
        ).length
      : marketingResources.filter((resource) => resource.type === type.slug).length;

    return accumulator;
  }, {});

  return (
    <main className="min-h-screen bg-[#f6f7f5]">
      <MarketingHeader />

      <section className="relative overflow-hidden pb-12 pt-14 md:pb-16 md:pt-18">
        <div className="absolute inset-x-0 top-0 h-[72%] bg-[#b7d7da]" />
        <div className="pointer-events-none absolute bottom-[-8rem] left-1/2 h-[16rem] w-[140%] -translate-x-1/2 rounded-[100%] bg-[#f6f7f5]" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="rounded-[3rem] border border-white/45 bg-white/42 px-8 py-10 shadow-[0_30px_90px_-62px_rgba(34,43,59,0.42)] backdrop-blur-sm md:px-10 md:py-12">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f97316]">
                  Resource Library
                </p>
                <h1 className="mt-4 text-5xl font-extrabold leading-[0.94] tracking-[-0.05em] text-[#2d3238] md:text-6xl">
                  Browse videos, guides, and operational insights for dental teams
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-[#415062]">
                  Use filters to explore SmartDent Pro resources by content type and workflow topic,
                  from imaging and charting to billing, scheduling, and multi-location reporting.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-[1.75rem] border border-white/55 bg-white/68 px-5 py-5">
                  <p className="text-3xl font-extrabold tracking-[-0.05em] text-[#20366b]">
                    {marketingResources.length}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#5f6d7e]">total library items</p>
                </div>
                <div className="rounded-[1.75rem] border border-white/55 bg-white/68 px-5 py-5">
                  <p className="text-3xl font-extrabold tracking-[-0.05em] text-[#20366b]">
                    {marketingResourceTypes.length - 1}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#5f6d7e]">content formats</p>
                </div>
                <div className="rounded-[1.75rem] border border-white/55 bg-white/68 px-5 py-5">
                  <p className="text-3xl font-extrabold tracking-[-0.05em] text-[#20366b]">
                    {marketingResourceTopics.length}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#5f6d7e]">workflow topics</p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-[1.85rem] border border-[#dbe4e7] bg-white px-5 py-5 shadow-[0_20px_60px_-48px_rgba(34,43,59,0.32)]">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f97316]">
                    Active filters
                  </p>
                  <p className="mt-2 text-lg font-semibold text-[#243248]">
                    {selectedFilterLabel}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {activeTopic ? (
                    <span className="inline-flex rounded-full border border-[#dce4e7] bg-[#f8fbfd] px-4 py-2 text-sm font-semibold text-[#4e6174]">
                      Topic: {getMarketingResourceTopicLabel(activeTopic)}
                    </span>
                  ) : null}
                  {activeType !== "all" ? (
                    <span className="inline-flex rounded-full border border-[#dce4e7] bg-[#f8fbfd] px-4 py-2 text-sm font-semibold text-[#4e6174]">
                      Type: {getMarketingResourceTypeLabel(activeType as MarketingResourceType)}
                    </span>
                  ) : null}
                  {activeTopic || activeType !== "all" ? (
                    <Link
                      href="/resources"
                      className="inline-flex rounded-full border border-[#dce4e7] px-4 py-2 text-sm font-semibold text-[#243248] transition hover:bg-[#fff5ed] hover:border-[#f7c7a0]"
                    >
                      Clear filters
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="overflow-x-auto pb-3">
          <div className="inline-flex min-w-full gap-2 md:min-w-0">
            {marketingResourceTypes.map((type) => {
              const isActive = type.slug === activeType;

              return (
                <Link
                  key={type.slug}
                  href={buildResourcesHref({ topic: activeTopic, type: type.slug })}
                  className={[
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition",
                    isActive
                      ? "border-[#9ec7d0] bg-[#d7eef1] text-[#20366b]"
                      : "border-transparent bg-white text-[#243248] hover:border-[#d7dfdc]"
                  ].join(" ")}
                >
                  <span>{type.label}</span>
                  <span className="rounded-full bg-white/80 px-2 py-0.5 text-xs font-bold text-[#5f6d7e]">
                    {allTypeCounts[type.slug] ?? 0}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {marketingResourceTopics.map((topic) => {
            const isActive = topic.slug === activeTopic;
            const isVisible = visibleTopicSet.has(topic.slug) || isActive;

            if (!isVisible) {
              return null;
            }

            return (
              <Link
                key={topic.slug}
                href={buildResourcesHref({ topic: topic.slug, type: activeType })}
                className={[
                  "rounded-full border px-4 py-2 text-sm font-semibold transition",
                  isActive
                    ? "border-[#f7c7a0] bg-[#fff4eb] text-[#243248]"
                    : "border-[#dce4e7] bg-white text-[#5f6d7e] hover:border-[#c7d8dd] hover:text-[#243248]"
                ].join(" ")}
              >
                {topic.label}
              </Link>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f97316]">
              Showing {filteredResources.length} resources
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-[#243248] md:text-4xl">
              {activeTopic
                ? `${getMarketingResourceTopicLabel(activeTopic)} resource library`
                : "SmartDent knowledge hub"}
            </h2>
          </div>
          <Link
            href="/schedule-demo"
            className="inline-flex rounded-full bg-[#f97316] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#fb8c3c]"
          >
            Schedule a product walkthrough
          </Link>
        </div>

        {filteredResources.length ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredResources.map((resource) => (
              <ResourceLibraryCard key={resource.slug} resource={resource} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-[2rem] border border-[#d7dfdc] bg-white px-8 py-10 text-center shadow-[0_24px_70px_-48px_rgba(34,43,59,0.4)]">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#f97316]">
              No resources found
            </p>
            <h3 className="mt-3 text-3xl font-extrabold tracking-[-0.04em] text-[#243248]">
              Try a different filter combination
            </h3>
            <p className="mt-4 text-base leading-7 text-[#5f6d7e]">
              This library view does not have a matching resource yet. Clear the filters or switch
              to another topic to keep exploring.
            </p>
            <div className="mt-6">
              <Link
                href="/resources"
                className="inline-flex rounded-full border border-[#dce4e7] px-5 py-3 text-sm font-semibold text-[#243248] transition hover:bg-[#fff5ed] hover:border-[#f7c7a0]"
              >
                Reset library filters
              </Link>
            </div>
          </div>
        )}
      </section>

      <MarketingFooter />
    </main>
  );
}
