import { Suspense } from "react";

import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-16">
      <section className="grid w-full gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[2.5rem] border border-border bg-slate-950 p-10 text-slate-100 shadow-ambient">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-300">
            Workspace access
          </p>
          <h1 className="mt-4 text-5xl font-semibold">Sign in to your clinic workspace</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
            Sign in with your SmartDent Pro account to access scheduling, patient records, billing,
            and practice operations. This page now connects directly to Supabase Auth.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-[2.5rem] border border-border bg-card p-10 shadow-ambient">
              <p className="text-sm font-medium text-muted-foreground">Loading sign-in form...</p>
            </div>
          }
        >
          <LoginForm />
        </Suspense>
      </section>
    </main>
  );
}
