"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  demoRequestSoftwareOptions,
  type DemoRequestFormValues
} from "@/lib/validations/demo-request";

const fieldClassName =
  "w-full rounded-[1.15rem] border border-[#d7dfe3] bg-[#f5f7fa] px-4 py-4 text-base text-[#243248] outline-none transition placeholder:text-[#6a7787] focus:border-[#7ea6a8] focus:bg-white focus:ring-2 focus:ring-[#9fd4d8]";

export function DemoRequestForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<DemoRequestFormValues>({
    defaultValues: {
      firstName: "",
      lastName: "",
      workEmail: "",
      phoneNumber: "",
      practiceName: "",
      websiteUrl: "",
      currentSoftware: "",
      isNewBusiness: false
    }
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);

    try {
      const response = await fetch("/api/communications/demo-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(values)
      });

      const result = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;

      if (!response.ok) {
        setSubmitError(
          result?.message ??
            "We could not submit your request right now. Please try again in a moment."
        );
        return;
      }

      setSubmittedName(values.firstName || values.practiceName || "there");
      setIsSubmitted(true);
      reset();
    } catch {
      setSubmitError("We could not submit your request right now. Please check your connection.");
    }
  });

  if (isSubmitted) {
    return (
      <div className="rounded-[2.35rem] border border-[#e1e7e8] bg-white p-8 shadow-[0_28px_80px_-48px_rgba(34,43,59,0.45)] md:p-10">
        <h2 className="text-4xl font-extrabold tracking-[-0.04em] text-[#2f3337] md:text-5xl">
          Request A Demo
        </h2>
        <p className="mt-5 text-lg leading-8 text-[#384657]">
          Thank you, {submittedName}. Your request is in and the SmartDent admin team has been
          notified by email. We will be in touch soon to schedule your personalized walkthrough.
        </p>
        <button
          type="button"
          onClick={() => {
            setIsSubmitted(false);
            setSubmitError(null);
          }}
          className="mt-8 inline-flex rounded-full border border-[#d6dfe2] px-5 py-3 text-sm font-semibold text-[#243248] transition hover:bg-[#f5f7fa]"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[2.35rem] border border-[#e1e7e8] bg-white p-8 shadow-[0_28px_80px_-48px_rgba(34,43,59,0.45)] md:p-10"
    >
      <h2 className="text-4xl font-extrabold tracking-[-0.04em] text-[#2f3337] md:text-5xl">
        Request A Demo
      </h2>

      {submitError ? (
        <div className="mt-6 rounded-[1.5rem] border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700">
          {submitError}
        </div>
      ) : null}

      <div className="mt-8 grid gap-5">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="sr-only">First name</span>
            <input
              type="text"
              placeholder="First Name"
              className={fieldClassName}
              {...register("firstName", {
                required: "First name is required."
              })}
            />
            {errors.firstName ? (
              <span className="text-sm font-medium text-red-600">{errors.firstName.message}</span>
            ) : null}
          </label>

          <label className="grid gap-2">
            <span className="sr-only">Last name</span>
            <input
              type="text"
              placeholder="Last Name"
              className={fieldClassName}
              {...register("lastName", {
                required: "Last name is required."
              })}
            />
            {errors.lastName ? (
              <span className="text-sm font-medium text-red-600">{errors.lastName.message}</span>
            ) : null}
          </label>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="sr-only">Work email</span>
            <input
              type="email"
              placeholder="Your Direct Work Email"
              className={fieldClassName}
              {...register("workEmail", {
                required: "Work email is required."
              })}
            />
            {errors.workEmail ? (
              <span className="text-sm font-medium text-red-600">{errors.workEmail.message}</span>
            ) : null}
          </label>

          <label className="grid gap-2">
            <span className="sr-only">Phone number</span>
            <input
              type="tel"
              placeholder="Phone Number"
              className={fieldClassName}
              {...register("phoneNumber", {
                required: "Phone number is required."
              })}
            />
            {errors.phoneNumber ? (
              <span className="text-sm font-medium text-red-600">{errors.phoneNumber.message}</span>
            ) : null}
          </label>
        </div>

        <label className="grid gap-2">
          <span className="sr-only">Practice name</span>
          <input
            type="text"
            placeholder="Practice Name"
            className={fieldClassName}
            {...register("practiceName", {
              required: "Practice name is required."
            })}
          />
          {errors.practiceName ? (
            <span className="text-sm font-medium text-red-600">{errors.practiceName.message}</span>
          ) : null}
        </label>

        <label className="grid gap-2">
          <span className="sr-only">Website URL</span>
          <input
            type="url"
            placeholder="Website URL"
            className={fieldClassName}
            {...register("websiteUrl")}
          />
        </label>

        <label className="grid gap-2">
          <span className="text-base font-semibold text-[#243248]">
            What is your current practice management software?
          </span>
          <select
            className={fieldClassName}
            {...register("currentSoftware", {
              required: "Please select your current software."
            })}
          >
            <option value="">Please Select</option>
            {demoRequestSoftwareOptions.map((software) => (
              <option key={software} value={software}>
                {software}
              </option>
            ))}
          </select>
          {errors.currentSoftware ? (
            <span className="text-sm font-medium text-red-600">
              {errors.currentSoftware.message}
            </span>
          ) : null}
        </label>

        <label className="flex items-center gap-3 text-base font-semibold text-[#243248]">
          <input
            type="checkbox"
            className="h-5 w-5 rounded border-[#c4d0d7] text-[#f97316] focus:ring-[#f97316]"
            {...register("isNewBusiness")}
          />
          Check if this is a new business
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 inline-flex w-fit rounded-full bg-[#f97316] px-8 py-4 text-base font-semibold text-slate-950 transition hover:bg-[#fb8c3c] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Sending request..." : "Request a Demo"}
        </button>
      </div>
    </form>
  );
}
