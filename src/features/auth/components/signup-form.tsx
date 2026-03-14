"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";

import { AuthNotice } from "@/features/auth/components/auth-notice";
import {
  hasSupabasePublicEnv,
  signInWithPassword,
  signOutCurrentUser,
  signUpWithPassword
} from "@/features/auth/services/browser-auth";
import type { SignupPayload } from "@/features/auth/types/auth";

type SignupFormValues = SignupPayload & {
  confirmPassword: string;
};

function isEmailConfirmationError(message: string | null | undefined) {
  const normalizedMessage = message?.toLowerCase().trim() ?? "";

  return normalizedMessage.includes("email") && normalizedMessage.includes("confirm");
}

function isEmailRateLimitError(message: string | null | undefined) {
  const normalizedMessage = message?.toLowerCase().trim() ?? "";

  return (
    normalizedMessage.includes("email rate limit") ||
    normalizedMessage.includes("rate limit exceeded") ||
    normalizedMessage.includes("too many requests") ||
    normalizedMessage.includes("over_email_send_rate_limit")
  );
}

export function SignupForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<SignupFormValues>({
    defaultValues: {
      practiceName: "",
      email: "",
      password: "",
      confirmPassword: ""
    }
  });

  const password = watch("password");
  const isBusy = isPending || isSubmitting;
  const isSupabaseReady = hasSupabasePublicEnv();

  const onSubmit = handleSubmit(async ({ practiceName, email, password, confirmPassword }) => {
    if (!isSupabaseReady) {
      setFormError(
        "Supabase auth is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY in your local environment first."
      );
      return;
    }

    if (password !== confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    setFormError(null);

    const { data, error } = await signUpWithPassword({
      practiceName,
      email,
      password
    });

    if (error) {
      if (isEmailRateLimitError(error.message)) {
        const { data: loginData, error: loginError } = await signInWithPassword({
          email,
          password
        });

        if (loginData.session) {
          await signOutCurrentUser();
        }

        if (!loginError || isEmailConfirmationError(loginError.message)) {
          const verificationParams = new URLSearchParams({
            signup: "success",
            email,
            verify: "1",
            rate_limit: "1"
          });

          startTransition(() => {
            router.push(`/login?${verificationParams.toString()}`);
            router.refresh();
          });

          return;
        }

        setFormError(
          "We hit a temporary email sending limit while setting up your workspace. Please wait a minute, then try again."
        );
        return;
      }

      setFormError(error.message);
      return;
    }

    if (data.session) {
      await signOutCurrentUser();
    }

    const loginParams = new URLSearchParams({
      signup: "success",
      email
    });

    if (!data.session) {
      loginParams.set("verify", "1");
    }

    startTransition(() => {
      router.push(`/login?${loginParams.toString()}`);
      router.refresh();
    });
  });

  return (
    <form className="rounded-[2.5rem] border border-border bg-slate-950 p-10 text-slate-100 shadow-ambient" onSubmit={onSubmit}>
      <div className="grid gap-5">
        {!isSupabaseReady ? (
          <AuthNotice
            tone="info"
            message="Signup is wired to Supabase, but it needs your public Supabase URL and a publishable key or legacy anon key in .env.local before registration can succeed."
          />
        ) : null}

        {formError ? <AuthNotice tone="error" message={formError} /> : null}

        <label className="grid gap-2 text-sm font-medium">
          Practice name
          <input
            type="text"
            placeholder="Downtown Family Dental"
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:ring-2 focus:ring-teal-300"
            {...register("practiceName", {
              required: "Practice name is required."
            })}
          />
          {errors.practiceName ? (
            <span className="text-sm text-amber-300">{errors.practiceName.message}</span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-medium">
          Admin email
          <input
            type="email"
            autoComplete="email"
            placeholder="owner@practice.com"
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:ring-2 focus:ring-teal-300"
            {...register("email", {
              required: "Email is required."
            })}
          />
          {errors.email ? <span className="text-sm text-amber-300">{errors.email.message}</span> : null}
        </label>

        <label className="grid gap-2 text-sm font-medium">
          Password
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a secure password"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 pr-14 outline-none focus:ring-2 focus:ring-teal-300"
              {...register("password", {
                required: "Password is required.",
                minLength: {
                  value: 8,
                  message: "Use at least 8 characters."
                }
              })}
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((current) => !current)}
              className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center text-slate-300 transition hover:text-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {showPassword ? (
                  <>
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
                    <circle cx="12" cy="12" r="3" />
                  </>
                ) : (
                  <>
                    <path d="m3 3 18 18" />
                    <path d="M10.6 10.7a3 3 0 0 0 4.2 4.2" />
                    <path d="M9.4 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a13.6 13.6 0 0 1-4 4.6" />
                    <path d="M6.7 6.8C4.1 8.4 2 12 2 12a13.7 13.7 0 0 0 10 6c1.6 0 3-.3 4.3-.9" />
                  </>
                )}
              </svg>
            </button>
          </div>
          {errors.password ? (
            <span className="text-sm text-amber-300">{errors.password.message}</span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-medium">
          Confirm password
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Confirm your password"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 pr-14 outline-none focus:ring-2 focus:ring-teal-300"
              {...register("confirmPassword", {
                required: "Please confirm your password.",
                validate: (value) => value === password || "Passwords do not match."
              })}
            />
            <button
              type="button"
              aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
              aria-pressed={showConfirmPassword}
              onClick={() => setShowConfirmPassword((current) => !current)}
              className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center text-slate-300 transition hover:text-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {showConfirmPassword ? (
                  <>
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
                    <circle cx="12" cy="12" r="3" />
                  </>
                ) : (
                  <>
                    <path d="m3 3 18 18" />
                    <path d="M10.6 10.7a3 3 0 0 0 4.2 4.2" />
                    <path d="M9.4 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a13.6 13.6 0 0 1-4 4.6" />
                    <path d="M6.7 6.8C4.1 8.4 2 12 2 12a13.7 13.7 0 0 0 10 6c1.6 0 3-.3 4.3-.9" />
                  </>
                )}
              </svg>
            </button>
          </div>
          {errors.confirmPassword ? (
            <span className="text-sm text-amber-300">{errors.confirmPassword.message}</span>
          ) : null}
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-300">
          <span>Admin users are created with the default `Admin` role.</span>
          <Link href="/login" className="font-semibold text-teal-300 hover:text-teal-200">
            Already have an account?
          </Link>
        </div>

        <button
          type="submit"
          disabled={isBusy}
          className="rounded-full bg-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isBusy ? "Creating workspace..." : "Provision workspace"}
        </button>
      </div>
    </form>
  );
}
