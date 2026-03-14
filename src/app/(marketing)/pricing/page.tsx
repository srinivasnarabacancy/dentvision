import Link from "next/link";

import { MarketingFooter } from "@/components/layout/marketing-footer";
import { MarketingHeader } from "@/components/layout/marketing-header";

const plans = [
  {
    name: "Starter Practice",
    price: "$349",
    description: "Ideal for single-location clinics building their digital foundation.",
    features: ["Core scheduling and patient management", "Billing, claims, and reports", "Patient communications"]
  },
  {
    name: "Growth Group",
    price: "$899",
    description: "For expanding practices that need multi-location oversight and automation.",
    features: ["Multi-location dashboards", "Inventory and staff scheduling", "AI clinical notes and forecasting"]
  },
  {
    name: "Enterprise Dental Network",
    price: "Custom",
    description: "For regional groups with advanced integrations, governance, and scale.",
    features: ["Dedicated onboarding and governance", "Advanced analytics and API support", "Custom compliance workflows"]
  }
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#f6f7f5]">
      <MarketingHeader />

      <section className="bg-[#b9d7d9] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-[2.75rem] border border-white/40 bg-white/35 px-8 py-10 backdrop-blur-sm md:px-12 md:py-14">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f97316]">
              Pricing Structure
            </p>
            <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-tight text-[#243248] md:text-6xl">
              SaaS packaging designed around how dental organizations grow
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#415062]">
              Use this as the commercial shell for Stripe-backed subscriptions, location-aware
              plans, onboarding, and enterprise governance in later implementation phases.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-10">
        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <article
              key={plan.name}
              className={[
                "rounded-[2rem] border p-8 shadow-[0_20px_60px_-44px_rgba(34,43,59,0.4)]",
                index === 1
                  ? "border-[#f7c7a0] bg-[#fff4eb]"
                  : "border-[#d5dfdd] bg-white"
              ].join(" ")}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f97316]">
                {plan.name}
              </p>
              <p className="mt-4 text-4xl font-semibold text-[#243248]">{plan.price}</p>
              <p className="mt-4 text-sm leading-7 text-[#5f6d7e]">{plan.description}</p>
              <div className="mt-6 grid gap-3">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="rounded-2xl border border-[#dbe3e1] bg-[#f8fbfa] px-4 py-3 text-sm text-[#243248]"
                  >
                    {feature}
                  </div>
                ))}
              </div>

              <Link
                href="/schedule-demo"
                className="mt-8 inline-flex rounded-full bg-[#f97316] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#fb8c3c]"
              >
                Talk to sales
              </Link>
            </article>
          ))}
        </div>
      </section>

      <MarketingFooter />
    </main>
  );
}
