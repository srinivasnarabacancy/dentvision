import Link from "next/link";

import {
  formatMarketingResourceDate,
  getMarketingResourceTopicLabel,
  getMarketingResourceTypeLabel,
  isPlayableMarketingResource,
  type MarketingResource
} from "@/lib/config/marketing-resources";

type ResourceLibraryCardProps = {
  resource: MarketingResource;
};

export function ResourceLibraryCard({ resource }: ResourceLibraryCardProps) {
  const isPlayable = isPlayableMarketingResource(resource);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#d7dfdc] bg-white shadow-[0_24px_70px_-48px_rgba(34,43,59,0.4)] transition hover:-translate-y-1 hover:border-[#bfd4da] hover:shadow-[0_30px_80px_-46px_rgba(34,43,59,0.42)]">
      <Link href={resource.href} className="block">
        <div className={`relative h-56 bg-gradient-to-br ${resource.cardGradient}`}>
          <div className="absolute inset-4 rounded-[1.7rem] border border-white/70 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.8),transparent_24%),linear-gradient(160deg,rgba(255,255,255,0.18),rgba(255,255,255,0.52))]" />
          <div className="absolute left-6 top-6 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/88 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#243248]">
              {getMarketingResourceTypeLabel(resource.type)}
            </span>
            <span className="rounded-full border border-white/55 bg-white/45 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#4d6176]">
              {getMarketingResourceTopicLabel(resource.topics[0])}
            </span>
          </div>

          <div className="absolute bottom-6 left-6 right-24 rounded-[1.55rem] border border-white/55 bg-white/72 px-5 py-4 backdrop-blur-sm">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#f97316]">
              {resource.artEyebrow}
            </p>
            <h3 className="mt-3 text-[1.65rem] font-extrabold leading-tight tracking-[-0.04em] text-[#243248]">
              {resource.artTitle}
            </h3>
          </div>

          <div className="absolute bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#243248] text-white shadow-[0_20px_50px_-26px_rgba(36,50,72,0.8)] transition group-hover:scale-105">
            {isPlayable ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="ml-0.5 h-6 w-6"
                fill="currentColor"
              >
                <path d="M8 5.5v13l10-6.5-10-6.5Z" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            )}
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-medium text-[#5d697c]">
          Publish Date: {formatMarketingResourceDate(resource.publishedAt)}
        </p>

        <Link href={resource.href}>
          <h3 className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-[-0.03em] text-[#243248]">
            {resource.title}
          </h3>
        </Link>

        <p className="mt-4 flex-1 text-base leading-7 text-[#5f6d7e]">{resource.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {resource.topics.map((topic) => (
            <Link
              key={topic}
              href={`/resources?topic=${topic}`}
              className="rounded-full border border-[#dde4e7] bg-[#f7fafb] px-3 py-1.5 text-xs font-semibold text-[#4f6073] transition hover:border-[#c5d6db] hover:bg-white"
            >
              {getMarketingResourceTopicLabel(topic)}
            </Link>
          ))}
        </div>

        <div className="mt-6">
          <Link
            href={resource.href}
            className="inline-flex items-center rounded-full border border-[#d7dfe3] px-4 py-2 text-sm font-semibold text-[#243248] transition hover:bg-[#fff5ed] hover:border-[#f7c7a0]"
          >
            {isPlayable ? "Watch resource" : "Open resource"}
          </Link>
        </div>
      </div>
    </article>
  );
}
