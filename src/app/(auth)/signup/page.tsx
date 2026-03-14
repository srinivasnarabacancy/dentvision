import { SignupForm } from "@/features/auth/components/signup-form";

export default function SignupPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-16">
      <section className="grid w-full gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[2.5rem] border border-border bg-card p-10 shadow-ambient">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            New practice onboarding
          </p>
          <h1 className="mt-4 text-5xl font-semibold text-foreground">
            Create your SmartDent Pro workspace
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
            Create a SmartDent Pro account for your practice. New workspaces are registered through
            Supabase Auth and prepared for the default admin role.
          </p>
        </div>

        <SignupForm />
      </section>
    </main>
  );
}
