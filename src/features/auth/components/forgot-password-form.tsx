"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { AuthNotice } from "@/features/auth/components/auth-notice";
import {
  hasSupabasePublicEnv,
  sendPasswordReset
} from "@/features/auth/services/browser-auth";

type ForgotPasswordValues = {
  email: string;
};

export function ForgotPasswordForm() {
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<ForgotPasswordValues>({
    defaultValues: {
      email: ""
    }
  });

  const isSupabaseReady = hasSupabasePublicEnv();

  const onSubmit = handleSubmit(async ({ email }) => {
    if (!isSupabaseReady) {
      setSuccessMessage(null);
      setFormError(
        "Supabase auth is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY in your local environment first."
      );
      return;
    }

    setFormError(null);
    setSuccessMessage(null);

    const { error } = await sendPasswordReset(email);

    if (error) {
      setFormError(error.message);
      return;
    }

    setSuccessMessage("Password reset instructions have been sent to your email.");
  });

  return (
    <form className="mt-8 grid gap-5" onSubmit={onSubmit}>
      {!isSupabaseReady ? (
        <AuthNotice
          tone="info"
          message="Password reset is wired up, but it needs your public Supabase URL and a publishable key or legacy anon key in .env.local before email delivery can work."
        />
      ) : null}

      {formError ? <AuthNotice tone="error" message={formError} /> : null}
      {successMessage ? <AuthNotice tone="success" message={successMessage} /> : null}

      <label className="grid gap-2 text-sm font-medium text-foreground">
        Work email
        <input
          type="email"
          autoComplete="email"
          placeholder="dentist@practice.com"
          className="rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
          {...register("email", {
            required: "Email is required."
          })}
        />
        {errors.email ? <span className="text-sm text-red-600">{errors.email.message}</span> : null}
      </label>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/login" className="text-sm font-semibold text-primary hover:underline">
          Back to login
        </Link>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Sending..." : "Send recovery link"}
        </button>
      </div>
    </form>
  );
}
