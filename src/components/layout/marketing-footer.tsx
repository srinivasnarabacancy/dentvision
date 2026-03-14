"use client";

import Link from "next/link";
import type { FormEvent, ReactNode } from "react";
import { useState } from "react";

import { appConfig } from "@/lib/config/app";

type FooterLink = {
  href: string;
  label: string;
};

type FooterSection = {
  title: string;
  links: FooterLink[];
};

type SocialLink = {
  href: string;
  icon: ReactNode;
  label: string;
};

const primarySections: FooterSection[] = [
  {
    title: "Platform",
    links: [
      { label: "Patient Management", href: "/features/patients" },
      { label: "Appointment Scheduling", href: "/features/appointments" },
      { label: "Treatment Planning", href: "/features/treatment-plans" },
      { label: "Billing & Payments", href: "/features/billing" },
      { label: "Insurance Claims", href: "/features/insurance" },
      { label: "Clinical Notes", href: "/features/clinical-notes" },
      { label: "Patient Communications", href: "/features/communications" },
      { label: "Reports & Analytics", href: "/features/reports" }
    ]
  },
  {
    title: "Knowledge Hub",
    links: [
      { label: "Resource Library", href: "/resources" },
      { label: "FAQs", href: "/faq" },
      { label: "Videos", href: "/resources?type=videos" },
      { label: "Webinars", href: "/resources?type=webinars" },
      { label: "Blogs", href: "/resources?type=blogs" },
      { label: "Case Studies", href: "/resources?type=case-studies" },
      { label: "Pricing", href: "/pricing" },
      { label: "Schedule Demo", href: "/schedule-demo" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About SmartDent", href: "/#company" },
      { label: "Services", href: "/#services" },
      { label: "Who We Serve", href: "/#who-we-serve" },
      { label: "SmartDent Mobile", href: "/#smartdent-mobile" },
      { label: "AI Suite", href: "/#ai-suite" },
      { label: "Contact Sales", href: "/schedule-demo" }
    ]
  }
];

const secondarySections: FooterSection[] = [
  {
    title: "Services",
    links: [
      { label: "Implementation & Migration", href: "/#services" },
      { label: "Team Training", href: "/#services" },
      { label: "Revenue Cycle Acceleration", href: "/#services" },
      { label: "Multi-location Rollout", href: "/schedule-demo" }
    ]
  },
  {
    title: "Who We Serve",
    links: [
      { label: "Single-location Practices", href: "/#who-we-serve" },
      { label: "Growing Dental Groups", href: "/#who-we-serve" },
      { label: "Specialty Clinics", href: "/#who-we-serve" },
      { label: "Operational Leaders", href: "/features/dashboard" }
    ]
  },
  {
    title: "Connect",
    links: [
      { label: "Book a Live Walkthrough", href: "/schedule-demo" },
      { label: "Browse Features", href: "/features" },
      { label: "Explore Resources", href: "/resources" },
      { label: "Read FAQs", href: "/faq" },
      { label: "Sign In", href: "/login" }
    ]
  }
];

const socialLinks: SocialLink[] = [
  {
    href: "https://www.facebook.com",
    label: "Facebook",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="currentColor"
      >
        <path d="M13.4 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.7-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H8v3.2h2.9V22h2.5Z" />
      </svg>
    )
  },
  {
    href: "https://www.youtube.com",
    label: "YouTube",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="currentColor"
      >
        <path d="M21.8 8.2a2.9 2.9 0 0 0-2-2C18 5.7 12 5.7 12 5.7s-6 0-7.8.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 1.7 12a30 30 0 0 0 .5 3.8 2.9 2.9 0 0 0 2 2c1.8.5 7.8.5 7.8.5s6 0 7.8-.5a2.9 2.9 0 0 0 2-2 30 30 0 0 0 .5-3.8 30 30 0 0 0-.5-3.8ZM10 14.9V9.1L15 12l-5 2.9Z" />
      </svg>
    )
  },
  {
    href: "https://www.instagram.com",
    label: "Instagram",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="3.8" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  },
  {
    href: "https://www.linkedin.com",
    label: "LinkedIn",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="currentColor"
      >
        <path d="M6.8 8.5H3.7V20h3.1V8.5ZM5.2 3.9a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM20.3 12.7c0-3.3-1.8-4.9-4.2-4.9-1.9 0-2.8 1-3.2 1.8h-.1V8.5H9.7c0 .8 0 11.5 0 11.5h3.1v-6.4c0-.3 0-.7.1-.9.2-.7.9-1.5 2-1.5 1.4 0 2 1.1 2 2.8V20H20v-7.3Z" />
      </svg>
    )
  }
];

function FooterSectionList({ section }: { section: FooterSection }) {
  return (
    <div>
      <h3 className="border-b border-white/18 pb-4 text-[1.75rem] font-semibold tracking-[-0.03em] text-white">
        {section.title}
      </h3>
      <div className="mt-5 grid gap-3">
        {section.links.map((link) => (
          <Link
            key={link.href + link.label}
            href={link.href}
            className="text-base leading-7 text-white/76 transition hover:text-white"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function MarketingFooter() {
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setIsSubscribed(false);
      setNotice("Enter a valid work email to join the SmartDent operator brief.");
      return;
    }

    setIsSubscribed(true);
    setNotice("Thanks for subscribing to our email!");
    setEmail("");
  };

  return (
    <footer className="mt-24 bg-[#2f3133] text-white">
      <div className="mx-auto max-w-7xl px-6 pb-6">
        <div className="relative -top-14 rounded-[2.75rem] bg-[#4b4f52] px-8 py-10 shadow-[0_34px_80px_-38px_rgba(17,20,25,0.6)] md:px-12 md:py-12">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#ffb067]">
                Stay Connected
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.05em] text-white md:text-5xl">
                Follow the SmartDent build
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-white/76">
                Product updates, implementation stories, and smarter dental operations ideas for
                teams modernizing the practice stack.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-[#3d4143] text-[#f97316] transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#454a4c] hover:text-[#ffb067]"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#ffb067]">
                Newsletter
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.05em] text-white md:text-5xl">
                Sign up for our newsletter
              </h2>

              {isSubscribed ? (
                <div className="mt-6 flex min-h-[9.5rem] items-center justify-center rounded-[2rem] border border-white/12 bg-[#3d4143] px-6 text-center">
                  <p className="text-xl font-medium leading-8 text-white/92">{notice}</p>
                </div>
              ) : (
                <>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-white/76">
                    Get monthly workflow notes, product highlights, and practical ideas for front
                    desk, providers, and practice leadership.
                  </p>

                  <form
                    onSubmit={handleNewsletterSubmit}
                    className="mt-6 flex flex-col gap-3 rounded-[2rem] border border-white/12 bg-[#3d4143] p-3 md:flex-row"
                  >
                    <input
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Enter your work email"
                      className="w-full rounded-full border border-white/10 bg-[#313537] px-5 py-3 text-base text-white outline-none placeholder:text-white/48 focus:border-[#7ecdd7]"
                    />
                    <button
                      type="submit"
                      className="inline-flex justify-center rounded-full bg-[#f97316] px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#fb8c3c]"
                    >
                      Subscribe
                    </button>
                  </form>

                  {notice ? <p className="mt-3 text-sm leading-6 text-white/72">{notice}</p> : null}
                </>
              )}
            </div>
          </div>
        </div>

        <div className="-mt-3 grid gap-10 lg:grid-cols-[1fr_1fr_1fr_0.95fr] xl:gap-14">
          {primarySections.map((section) => (
            <FooterSectionList key={section.title} section={section} />
          ))}

          <aside className="rounded-[2.4rem] border border-white/10 bg-[#36393c] p-7 shadow-[0_24px_70px_-44px_rgba(0,0,0,0.45)]">
            <Link href="/" className="inline-flex items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-[1.2rem] bg-[linear-gradient(145deg,#15356d_0%,#1e6998_56%,#3db8c6_100%)] shadow-[0_14px_36px_-18px_rgba(21,53,109,0.7)]">
                <span className="absolute inset-x-3 top-3 h-2.5 rounded-full bg-white/95" />
                <span className="absolute bottom-3 left-3 h-2.5 w-2.5 rounded-full bg-[#ffb067]" />
                <span className="absolute bottom-3 right-3 h-2.5 w-6 rounded-full bg-white/80" />
                <span className="absolute inset-x-3 bottom-1.5 h-[3px] rounded-full bg-[#f97316]" />
              </div>

              <div>
                <p className="text-[2rem] font-extrabold tracking-[-0.05em] text-white">
                  SmartDent
                </p>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/60">
                  Pro
                </p>
              </div>
            </Link>

            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-[#ffb067]">
              Cloud-native dental operations
            </p>
            <p className="mt-4 text-base leading-8 text-white/76">{appConfig.tagline}</p>

            <div className="mt-6 border-t border-white/12 pt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/58">
                Support
              </p>
              <a
                href={`mailto:${appConfig.supportEmail}`}
                className="mt-3 block text-xl font-semibold text-white transition hover:text-[#ffb067]"
              >
                {appConfig.supportEmail}
              </a>
              <p className="mt-3 text-sm leading-7 text-white/68">
                For product questions, rollout planning, and security-minded practice operations.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/schedule-demo"
                className="inline-flex rounded-full bg-[#f97316] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#fb8c3c]"
              >
                Book a walkthrough
              </Link>
              <Link
                href="/resources"
                className="inline-flex rounded-full border border-white/14 px-5 py-3 text-sm font-semibold text-white/86 transition hover:bg-white/6"
              >
                Explore library
              </Link>
            </div>
          </aside>
        </div>

        <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-3">
          {secondarySections.map((section) => (
            <FooterSectionList key={section.title} section={section} />
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-white/64 md:flex-row md:items-center md:justify-between">
          <p>© 2026 SmartDent Pro. Built for modern dental operators.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/features" className="transition hover:text-white">
              Features
            </Link>
            <Link href="/pricing" className="transition hover:text-white">
              Pricing
            </Link>
            <Link href="/resources" className="transition hover:text-white">
              Resources
            </Link>
            <Link href="/faq" className="transition hover:text-white">
              FAQs
            </Link>
            <Link href="/schedule-demo" className="transition hover:text-white">
              Schedule Demo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
