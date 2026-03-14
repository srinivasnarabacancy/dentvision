"use client";

import { createClient as createSupabaseClient } from "@/lib/supabase/client";
import { hasSupabasePublicEnv } from "@/lib/supabase/config";

import type { LoginCredentials, SignupPayload } from "@/features/auth/types/auth";

let browserClient: ReturnType<typeof createSupabaseClient> | null = null;

export { hasSupabasePublicEnv };

function getBrowserClient() {
  if (!hasSupabasePublicEnv()) {
    throw new Error(
      "Supabase authentication is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment."
    );
  }

  browserClient ??= createSupabaseClient();

  return browserClient;
}

function getAuthRedirectUrl(pathname = "/login", searchParams?: Record<string, string>) {
  const appUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    (typeof window === "undefined" ? undefined : window.location.origin);

  if (!appUrl) {
    return undefined;
  }

  const redirectUrl = new URL(pathname, appUrl);

  Object.entries(searchParams ?? {}).forEach(([key, value]) => {
    redirectUrl.searchParams.set(key, value);
  });

  return redirectUrl.toString();
}

export async function signInWithPassword({ email, password }: LoginCredentials) {
  return getBrowserClient().auth.signInWithPassword({
    email,
    password
  });
}

export async function signUpWithPassword({
  practiceName,
  email,
  password
}: SignupPayload) {
  return getBrowserClient().auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: getAuthRedirectUrl("/login", {
        confirmed: "1"
      }),
      data: {
        practice_name: practiceName,
        role: "Admin"
      }
    }
  });
}

export async function sendPasswordReset(email: string) {
  return getBrowserClient().auth.resetPasswordForEmail(
    email,
    getAuthRedirectUrl("/login")
      ? {
          redirectTo: getAuthRedirectUrl("/login")
        }
      : undefined
  );
}

export async function resendSignupConfirmation(email: string) {
  return getBrowserClient().auth.resend({
    type: "signup",
    email,
    options: {
      emailRedirectTo: getAuthRedirectUrl("/login", {
        confirmed: "1"
      })
    }
  });
}

export async function signOutCurrentUser() {
  return getBrowserClient().auth.signOut();
}
