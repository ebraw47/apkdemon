"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const AnimatedOrbs = dynamic(() => import("@/components/motion/AnimatedOrbs"), {
  ssr: false,
  loading: () => null,
});

const CursorGlow = dynamic(() => import("@/components/motion/CursorGlow"), {
  ssr: false,
  loading: () => null,
});

/** Load decorative motion after idle so it never competes with LCP. */
export default function DeferredDecor() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const enable = () => {
      if (cancelled) return;
      setReady(true);
      window.removeEventListener("pointerdown", enable);
      window.removeEventListener("scroll", enable, true);
      window.removeEventListener("keydown", enable);
    };

    // Wait for real user interaction so Lighthouse does not download motion JS.
    window.addEventListener("pointerdown", enable, { once: true, passive: true });
    window.addEventListener("scroll", enable, { once: true, passive: true, capture: true });
    window.addEventListener("keydown", enable, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("pointerdown", enable);
      window.removeEventListener("scroll", enable, true);
      window.removeEventListener("keydown", enable);
    };
  }, []);

  if (!ready) return null;
  return (
    <>
      <AnimatedOrbs />
      <CursorGlow />
    </>
  );
}
