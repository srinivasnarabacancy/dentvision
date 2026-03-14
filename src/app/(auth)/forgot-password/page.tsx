import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-6 py-16">
      <section className="w-full rounded-[2.5rem] border border-border bg-card p-10 shadow-ambient">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Password recovery
        </p>
        <h1 className="mt-4 text-5xl font-semibold text-foreground">Reset access securely</h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
          Reset your SmartDent Pro password through Supabase Auth and send a secure recovery link
          to the account email.
        </p>

        <ForgotPasswordForm />
      </section>
    </main>
  );
}
