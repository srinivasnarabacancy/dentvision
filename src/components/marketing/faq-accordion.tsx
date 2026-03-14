"use client";

import { useState } from "react";

import type { MarketingFaq } from "@/lib/config/marketing-faqs";

type FaqAccordionProps = {
  items: MarketingFaq[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <div className="border-y border-[#d8e1e6]">
      {items.map((item) => {
        const isOpen = openQuestion === item.question;
        const panelId = `faq-panel-${item.question.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

        return (
          <div key={item.question} className="border-b border-[#d8e1e6] last:border-b-0">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-6 px-4 py-8 text-left transition hover:bg-white/55 md:px-8 md:py-9"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenQuestion(isOpen ? null : item.question)}
            >
              <span className="max-w-4xl text-xl font-semibold leading-9 tracking-[-0.03em] text-[#243248] md:text-[2rem] md:leading-[1.35]">
                {item.question}
              </span>

              <span
                className={[
                  "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-[#f2a27b] transition md:h-14 md:w-14",
                  isOpen
                    ? "border-[#f2a27b] bg-[#fff4eb]"
                    : "border-[#f6b28d] bg-white"
                ].join(" ")}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className={["h-6 w-6 transition-transform duration-200", isOpen ? "rotate-45" : "rotate-0"].join(" ")}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14" />
                  <path d="M5 12h14" />
                </svg>
              </span>
            </button>

            {isOpen ? (
              <div id={panelId} className="px-4 pb-8 md:px-8 md:pb-9">
                <div className="max-w-4xl text-base leading-8 text-[#5f6d7e] md:text-lg md:leading-8">
                  {item.answer}
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
