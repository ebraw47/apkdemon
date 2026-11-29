"use client";

import { useState } from "react";
import { BRAND } from "@/lib/brand";

const faqs = [
  {
    question: "What is APK Demon?",
    answer:
      "APK Demon is an independent editorial site on apkdemon.com.pk. We write Android APK install guides for apps and games that people in Pakistan actually search for — with install steps, permission notes, and payment caveats when they matter.",
  },
  {
    question: "Do you host or sell APK files?",
    answer:
      "No. We publish guides and link to referral or official download paths when available. We are not an app store, and we do not operate the apps we cover.",
  },
  {
    question: "Are the guides free to read?",
    answer:
      "Yes. Browsing guides on APK Demon is free. Some third-party apps may ask for accounts, deposits, or subscriptions after you install — that is between you and that app.",
  },
  {
    question: "Is sideloading safe?",
    answer:
      "Sideloading always carries risk. Prefer the download control on our guide page, read permission prompts, and avoid random WhatsApp APKs. Install unknown apps only from a source you trust.",
  },
  {
    question: "Why do some guides mention JazzCash, Easypaisa, or USDT?",
    answer:
      "Only when that app actually shows those rails. We document what the wallet screen displays at the time of writing — including maintenance badges — so you are not guessing from another site’s screenshot.",
  },
  {
    question: "Do you guarantee earnings from games?",
    answer:
      "No. Real-money and casino-style titles are entertainment with risk. We never promise profits. Adults only where required — see our Responsible Gaming page.",
  },
  {
    question: "How do I report a broken step or outdated page?",
    answer: `Email ${BRAND.email} with the guide URL and what changed on your screen. We refresh pages when install flows or payment rails move.`,
  },
];

export default function LandingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-border py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <p className="section-label">Support</p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          FAQ
        </h2>
        <p className="mt-3 text-body">
          Short answers about the desk. Email{" "}
          <a
            href={`mailto:${BRAND.email}`}
            className="font-medium text-accent-bright hover:text-white"
          >
            {BRAND.email}
          </a>{" "}
          if you need a human.
        </p>

        <div className="mt-10 divide-y divide-border border-y border-border">
          {faqs.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span className="text-base font-semibold text-white sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-strong text-accent-bright transition ${
                      open ? "rotate-45 bg-accent/15" : "bg-surface-raised"
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl text-sm leading-relaxed text-body sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
