"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  knowledgeHubNavigation,
  marketingFeatureNavigation,
  marketingNavigation
} from "@/lib/config/navigation";

export function MarketingHeader() {
  const pathname = usePathname();
  const featureNavigationItem = marketingNavigation.find((item) => item.label === "Features");
  const knowledgeHubNavigationItem = marketingNavigation.find(
    (item) => item.label === "Knowledge Hub"
  );
  const secondaryMarketingNavigation = marketingNavigation.filter(
    (item) => item.label !== "Features" && item.label !== "Knowledge Hub"
  );
  const isFeaturesRoute = pathname === "/features" || pathname.startsWith("/features/");
  const isFaqRoute = pathname === "/faq";
  const isPricingRoute = pathname === "/pricing";
  const isResourcesRoute = pathname === "/resources" || pathname.startsWith("/resources/");
  const isKnowledgeHubRoute = isFaqRoute || isPricingRoute || isResourcesRoute;

  const getMarketingLinkClassName = (href: string) => {
    const isActive =
      href === "/resources" ? isResourcesRoute : href === "/faq" ? isFaqRoute : false;

    return isActive ? "text-white" : "text-white/90 hover:text-white";
  };

  return (
    <header className="relative">
      <div className="h-1 w-full bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300" />

      <div className="border-b border-[#d7dfdc] bg-white">
        <div className="mx-auto flex max-w-7xl items-center px-6 py-5">
          <Link href="/" className="inline-flex items-center gap-4">
            <div className="relative h-12 w-12 overflow-hidden rounded-[1.15rem] bg-[linear-gradient(145deg,#15356d_0%,#1e6998_56%,#3db8c6_100%)] shadow-[0_14px_36px_-18px_rgba(21,53,109,0.7)]">
              <span className="absolute inset-x-3 top-3 h-2.5 rounded-full bg-white/95" />
              <span className="absolute bottom-3 left-3 h-2.5 w-2.5 rounded-full bg-[#ffb067]" />
              <span className="absolute bottom-3 right-3 h-2.5 w-6 rounded-full bg-white/80" />
              <span className="absolute inset-x-3 bottom-1.5 h-[3px] rounded-full bg-[#f97316]" />
            </div>

            <div>
              <div className="flex items-center gap-3">
                <p className="text-[2rem] font-extrabold tracking-[-0.05em] text-[#243248]">
                  DentVision
                </p>
                <span className="rounded-full bg-[#eef4f8] px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.24em] text-[#15356d]">
                  Pro
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>

      <div className="bg-[#2b2d2f]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-3.5 lg:flex-row lg:items-center lg:justify-between">
          <nav className="hidden items-center gap-x-8 gap-y-3 text-sm font-medium text-white/90 lg:flex">
            {featureNavigationItem ? (
              <div className="group relative">
                <Link
                  href={featureNavigationItem.href}
                  className={[
                    "inline-flex items-center gap-2 transition hover:text-white",
                    isFeaturesRoute ? "text-white" : "text-white/90"
                  ].join(" ")}
                >
                  <span>Features</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 transition group-hover:translate-y-px"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Link>

                <div className="pointer-events-none invisible absolute left-0 top-full z-40 pt-4 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100">
                  <div className="grid w-[46rem] grid-cols-[0.95fr_1.45fr] gap-4 rounded-[2rem] border border-[#254569] bg-[#112a4c] p-4 shadow-[0_30px_80px_-36px_rgba(6,16,38,0.85)]">
                    <div className="rounded-[1.65rem] border border-white/10 bg-[linear-gradient(155deg,#17396b_0%,#1a4f78_50%,#2c9ba6_100%)] p-5 text-white">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd0ab]">
                        SmartDent Suite
                      </p>
                      <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em]">
                        Explore features built for front desk, providers, and operators
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-white/80">
                        Scheduling, charting, billing, insurance, analytics, and patient engagement
                        designed around modern dental workflows.
                      </p>

                      <div className="mt-6 grid gap-3">
                        <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white/90">
                          Integrated operational modules
                        </div>
                        <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white/90">
                          Multi-location ready architecture
                        </div>
                        <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white/90">
                          AI-supported documentation and workflows
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-2 rounded-[1.65rem] bg-[#0d2340] p-3">
                      <div className="grid max-h-[28rem] gap-2 overflow-y-auto pr-1">
                        {marketingFeatureNavigation.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={[
                              "rounded-[1.2rem] border px-4 py-3 transition",
                              pathname === item.href
                                ? "border-[#4c7aa6] bg-white/10"
                                : "border-transparent hover:border-[#305781] hover:bg-white/5"
                            ].join(" ")}
                          >
                            <p
                              className={[
                                "text-sm font-semibold",
                                pathname === item.href ? "text-white" : "text-white"
                              ].join(" ")}
                            >
                              {item.label}
                            </p>
                            <p
                              className={[
                                "mt-1 text-sm leading-6",
                                pathname === item.href ? "text-[#d9e8f5]" : "text-[#a9bed2]"
                              ].join(" ")}
                            >
                              {item.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {knowledgeHubNavigationItem ? (
              <div className="group relative">
                <Link
                  href={knowledgeHubNavigationItem.href}
                  className={[
                    "inline-flex items-center gap-2 transition hover:text-white",
                    isKnowledgeHubRoute ? "text-white" : "text-white/90"
                  ].join(" ")}
                >
                  <span>{knowledgeHubNavigationItem.label}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 transition group-hover:translate-y-px"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Link>

                <div className="pointer-events-none invisible absolute left-0 top-full z-40 pt-4 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100">
                  <div className="grid w-[34rem] gap-4 rounded-[2rem] border border-[#254569] bg-[#112a4c] p-4 shadow-[0_30px_80px_-36px_rgba(6,16,38,0.85)]">
                    <div className="rounded-[1.65rem] border border-white/10 bg-[linear-gradient(155deg,#17396b_0%,#1a4f78_55%,#2c9ba6_100%)] p-5 text-white">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffd0ab]">
                        Knowledge Hub
                      </p>
                      <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em]">
                        Practical answers, pricing guidance, and rollout resources
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-white/80">
                        Give teams a single place to explore onboarding answers, resource content,
                        and next-step buying information.
                      </p>
                    </div>

                    <div className="grid gap-2 rounded-[1.65rem] bg-[#0d2340] p-3">
                      {knowledgeHubNavigation.map((item) => {
                        const isActive =
                          pathname === item.href ||
                          (item.href.startsWith("/resources") && isResourcesRoute);

                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={[
                              "rounded-[1.2rem] border px-4 py-3 transition",
                              isActive
                                ? "border-[#4c7aa6] bg-white/10"
                                : "border-transparent hover:border-[#305781] hover:bg-white/5"
                            ].join(" ")}
                          >
                            <p className="text-sm font-semibold text-white">{item.label}</p>
                            <p
                              className={[
                                "mt-1 text-sm leading-6",
                                isActive ? "text-[#d9e8f5]" : "text-[#a9bed2]"
                              ].join(" ")}
                            >
                              {item.description}
                            </p>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {secondaryMarketingNavigation.map((item) => (
              <Link key={item.href} href={item.href} className={getMarketingLinkClassName(item.href)}>
                {item.label}
              </Link>
            ))}
          </nav>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium text-white/90 lg:hidden">
            <Link href="/features" className="hover:text-white">
              Features
            </Link>
            {knowledgeHubNavigationItem ? (
              <Link href="/faq" className={getMarketingLinkClassName("/faq")}>
                {knowledgeHubNavigationItem.label}
              </Link>
            ) : null}
            {secondaryMarketingNavigation.map((item) => (
              <Link key={item.href} href={item.href} className={getMarketingLinkClassName(item.href)}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#ai-suite"
              className="inline-flex items-center rounded-full bg-[#5f4761] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#725476]"
            >
              SmartDent AI
            </Link>
            <button
              type="button"
              aria-label="Search"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/10"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
            <Link
              href="/schedule-demo"
              className="inline-flex items-center rounded-full bg-[#f97316] px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-[#fb8c3c]"
            >
              Schedule Demo
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
