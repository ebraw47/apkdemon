"use client";

import { useEffect, useState } from "react";

export default function ScrollTopBottom() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 320);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function scrollToBottom() {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-[10.25rem] right-4 z-[60] flex flex-col gap-2 sm:bottom-[11.5rem] sm:right-6">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/40 bg-surface/95 text-accent-bright shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-sm transition hover:border-accent hover:bg-accent/15 hover:text-white"
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          aria-hidden
        >
          <path d="M6 14l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        onClick={scrollToBottom}
        aria-label="Scroll to bottom"
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/40 bg-surface/95 text-accent-bright shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-sm transition hover:border-accent hover:bg-accent/15 hover:text-white"
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          aria-hidden
        >
          <path d="M6 10l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
