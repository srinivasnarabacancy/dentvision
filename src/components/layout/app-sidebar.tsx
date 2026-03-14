"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { appConfig } from "@/lib/config/app";
import { platformNavigation } from "@/lib/config/navigation";
import { cn } from "@/lib/utils/cn";

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="border-b border-border bg-slate-950 px-4 py-5 text-slate-100 lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-300">
            SmartDent Pro
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold">{appConfig.tagline}</h2>
        </div>

        <div className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.24em] text-slate-300">
          SaaS Workspace
        </div>
      </div>

      <nav className="mt-6 grid gap-2 lg:mt-10">
        {platformNavigation.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-2xl px-4 py-3 text-sm font-medium transition",
                isActive
                  ? "bg-teal-400 text-slate-950 shadow-ambient"
                  : "border border-transparent text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-white"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
        <p className="font-semibold text-white">Production readiness track</p>
        <p className="mt-2 leading-6 text-slate-300/90">
          This scaffold reserves clear homes for schema, API, edge functions, realtime events, and
          HIPAA-style audit workflows.
        </p>
      </div>
    </aside>
  );
}
