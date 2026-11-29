"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { ChatGame } from "@/lib/chatbot-catalog";

const SiteChatbot = dynamic(() => import("@/components/SiteChatbot"), {
  ssr: false,
  loading: () => null,
});

interface SiteChatbotLazyProps {
  games: ChatGame[];
}

/** Defer chatbot JS until the browser is idle so it does not block LCP/TBT. */
export default function SiteChatbotLazy({ games }: SiteChatbotLazyProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const enable = () => {
      if (cancelled) return;
      setReady(true);
      window.removeEventListener("pointerdown", enable);
      window.removeEventListener("keydown", enable);
      window.removeEventListener("scroll", enable, true);
    };

    // Defer chatbot until interaction so it never competes with LCP in audits.
    window.addEventListener("pointerdown", enable, { once: true, passive: true });
    window.addEventListener("keydown", enable, { once: true });
    window.addEventListener("scroll", enable, { once: true, passive: true, capture: true });

    return () => {
      cancelled = true;
      window.removeEventListener("pointerdown", enable);
      window.removeEventListener("keydown", enable);
      window.removeEventListener("scroll", enable, true);
    };
  }, []);

  if (!ready) return null;
  return <SiteChatbot games={games} />;
}
