"use client";

import { usePathname } from "next/navigation";

import { platformNavigation } from "@/lib/config/navigation";

import { ThemeToggle } from "./theme-toggle";

function getCurrentLabel(pathname: string) {
  return platformNavigation.find((item) => item.href === pathname)?.label ?? "Workspace";
}

export function AppHeader() {
  const pathname = usePathname();
  const title = getCurrentLabel(pathname);

  return (
    <header className="sticky top-0 z-20 border-b border-border/80 bg-background/85 backdrop-blur">
      <div className="flex flex-col gap-4 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            SmartDent Cloud
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-foreground">{title}</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Multi-tenant dental operations, AI automation, and compliant clinic workflows in one
            modern workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
            Practice: Downtown Family Dental
          </div>
          <div className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
            Location: Chicago Loop
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
