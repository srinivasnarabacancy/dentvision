"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";

import { AuthNotice } from "@/features/auth/components/auth-notice";
import {
  hasSupabasePublicEnv,
  resendSignupConfirmation,
  signInWithPassword
} from "@/features/auth/services/browser-auth";
import type { LoginCredentials } from "@/features/auth/types/auth";

function isEmailConfirmationError(message: string | null) {
  if (!message) {
    return false;
  }

  const normalizedMessage = message.toLowerCase();

  return normalizedMessage.includes("email") && normalizedMessage.includes("confirm");
}

function isEmailRateLimitError(message: string | null) {
  if (!message) {
    return false;
  }

  const normalizedMessage = message.toLowerCase();

  return (
    normalizedMessage.includes("email rate limit") ||
    normalizedMessage.includes("rate limit exceeded") ||
    normalizedMessage.includes("too many requests") ||
    normalizedMessage.includes("over_email_send_rate_limit")
  );
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const [resendNotice, setResendNotice] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<LoginCredentials>({
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const isBusy = isPending || isSubmitting;
  const isSupabaseReady = hasSupabasePublicEnv();
  const signupCompleted = searchParams.get("signup") === "success";
  const requiresEmailVerification = searchParams.get("verify") === "1";
  const emailConfirmed = searchParams.get("confirmed") === "1";
  const emailRateLimited = searchParams.get("rate_limit") === "1";
  const signupEmail = searchParams.get("email");
  const currentEmail = watch("email");
  const emailNeedsConfirmation = isEmailConfirmationError(formError);
  const canResendConfirmation =
    isSupabaseReady && Boolean(currentEmail) && (requiresEmailVerification || emailNeedsConfirmation);

  useEffect(() => {
    if (signupEmail) {
      setValue("email", signupEmail);
    }
  }, [setValue, signupEmail]);

  const signupNotice = emailConfirmed
    ? "Your email has been confirmed. Sign in with your password to continue."
    : signupCompleted
      ? requiresEmailVerification
        ? "Your account has been created. Check your inbox to confirm your email, then sign in."
        : "Your account has been created successfully. Sign in with your new credentials."
      : null;
  const rateLimitNotice = emailRateLimited
    ? "We already sent a confirmation email recently. Check your inbox and spam folder first. If you still need another link, wait a minute and then resend it from this page."
    : null;

  const handleResendConfirmation = async () => {
    if (!isSupabaseReady) {
      setFormError(
        "Supabase auth is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY in your local environment first."
      );
      return;
    }

    const isEmailValid = await trigger("email");

    if (!isEmailValid) {
      return;
    }

    setIsResending(true);
    setResendNotice(null);

    const { error } = await resendSignupConfirmation(currentEmail);

    setIsResending(false);

    if (error) {
      setFormError(
        isEmailRateLimitError(error.message)
          ? "A confirmation email was already sent recently. Please wait a minute before requesting another one."
          : error.message
      );
      return;
    }

    setFormError(null);
    setResendNotice(`We sent a fresh confirmation link to ${currentEmail}.`);
  };

  const onSubmit = handleSubmit(async (values) => {
    if (!isSupabaseReady) {
      setFormError(
        "Supabase auth is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY in your local environment first."
      );
      return;
    }

    setFormError(null);
    setResendNotice(null);

    const { error } = await signInWithPassword(values);

    if (error) {
      setFormError(
        isEmailConfirmationError(error.message)
          ? "Your email has not been confirmed yet. Open the confirmation email we sent you, or resend it below."
          : error.message
      );
      return;
    }

    startTransition(() => {
      router.push("/dashboard");
      router.refresh();
    });
  });

  return (
    <form onSubmit={onSubmit} className="rounded-[2.5rem] border border-border bg-card p-10 shadow-ambient">
      <div className="grid gap-5">
        {signupNotice ? <AuthNotice tone="success" message={signupNotice} /> : null}
        {rateLimitNotice ? <AuthNotice tone="info" message={rateLimitNotice} /> : null}

        {!isSupabaseReady ? (
          <AuthNotice
            tone="info"
            message="Authentication is ready in the codebase, but it needs your Supabase public URL and a publishable key or legacy anon key in .env.local before sign-in can succeed."
          />
        ) : null}

        {formError ? <AuthNotice tone="error" message={formError} /> : null}
        {resendNotice ? <AuthNotice tone="success" message={resendNotice} /> : null}

        <label className="grid gap-2 text-sm font-medium text-foreground">
          Work email
          <input
            type="email"
            autoComplete="email"
            placeholder="doctor@smartdentpro.com"
            className="rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
            {...register("email", {
              required: "Email is required."
            })}
          />
          {errors.email ? <span className="text-sm text-red-600">{errors.email.message}</span> : null}
        </label>

        <label className="grid gap-2 text-sm font-medium text-foreground">
          Password
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              className="w-full rounded-2xl border border-border bg-background px-4 py-3 pr-14 outline-none focus:ring-2 focus:ring-ring"
              {...register("password", {
                required: "Password is required."
              })}
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((current) => !current)}
              className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center text-muted-foreground transition hover:text-foreground"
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
            <span className="text-sm text-red-600">{errors.password.message}</span>
          ) : null}
        </label>

        {canResendConfirmation ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            <p className="font-medium">Need another confirmation email?</p>
            <p className="mt-1">
              Use the same work email and we&apos;ll send you a fresh verification link.
            </p>
            <button
              type="button"
              onClick={handleResendConfirmation}
              disabled={isBusy || isResending}
              className="mt-3 inline-flex items-center rounded-full border border-amber-300 px-4 py-2 font-semibold text-amber-900 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isResending ? "Sending confirmation..." : "Resend confirmation email"}
            </button>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <Link href="/forgot-password" className="font-semibold text-primary hover:underline">
            Forgot password?
          </Link>
          <Link href="/signup" className="text-muted-foreground hover:text-foreground">
            Need an account? Create one
          </Link>
        </div>

        <button
          type="submit"
          disabled={isBusy}
          className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isBusy ? "Signing in..." : "Continue to dashboard"}
        </button>
      </div>
    </form>
  );
}
