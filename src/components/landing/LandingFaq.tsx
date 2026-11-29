"use client";

import { useState } from "react";
import { BRAND } from "@/lib/brand";

const faqs = [
  {
    question: "What is APK Demon?",
    answer:
      "APK Demon is a cross-device game hub for Android, iOS, and Mac. Browse charts, import titles, and jump into cloud play from one clean home screen.",
  },
  {
    question: "Is APK Demon free?",
    answer:
      "Yes. Core browsing and install guides stay free. Cloud or premium features may need a stable connection and an account when enabled.",
  },
  {
    question: "Which devices are supported?",
    answer:
      "Android phones and tablets, iPhone and iPad, and Mac. Use the download row to pick the build for your device.",
  },
  {
    question: "Do you support controllers and touch?",
    answer:
      "Yes. Touch controls work out of the box on mobile, and controller input is supported where the game and platform allow it.",
  },
  {
    question: "Can I play PC-style games?",
    answer:
      "Where available, import and cloud options let you reach larger titles without filling local storage. Availability depends on the title and your network.",
  },
  {
    question: "Do I need the internet?",
    answer:
      "Local installs can run offline once downloaded. Cloud play and live charts need a stable connection.",
  },
  {
    question: "How do I get started?",
    answer:
      "Choose Android, Google Play, iOS, or Mac from the download buttons, install, and open APK Demon to start browsing.",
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
          Questions first. Email{" "}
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
