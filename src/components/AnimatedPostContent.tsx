"use client";

import { useEffect, useRef } from "react";

interface AnimatedPostContentProps {
  html: string;
  className?: string;
}

/**
 * Renders post HTML with:
 * - Working FAQ accordion toggles (legacy Kadence markup still supported)
 * - Screenshot slideshow prev/next controls
 *
 * No scroll-driven transforms — image-heavy APK guides must stay smooth on mobile.
 */
export default function AnimatedPostContent({
  html,
  className = "",
}: AnimatedPostContentProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cleanups: Array<() => void> = [];

    root.querySelectorAll<HTMLElement>(".wp-block-kadence-accordion").forEach((accordion) => {
      const wrap = accordion.querySelector<HTMLElement>(".kt-accordion-inner-wrap");
      if (!wrap) return;

      const allowMultiple = wrap.getAttribute("data-allow-multiple-open") === "true";
      const startOpen = Number(wrap.getAttribute("data-start-open") ?? "-1");
      const panes = Array.from(
        wrap.querySelectorAll<HTMLElement>(
          ":scope > .wp-block-kadence-pane, :scope > .kt-accordion-pane",
        ),
      );

      const setPaneOpen = (pane: HTMLElement, open: boolean) => {
        const panel = pane.querySelector<HTMLElement>(".kt-accordion-panel");
        const header = pane.querySelector<HTMLElement>(".kt-blocks-accordion-header");
        if (!panel) return;

        pane.classList.toggle("kt-accordion-pane-active", open);
        panel.classList.toggle("kt-accordion-panel-hidden", !open);
        panel.classList.toggle("kt-accordion-panel-active", open);
        header?.setAttribute("aria-expanded", open ? "true" : "false");
      };

      panes.forEach((pane, index) => {
        setPaneOpen(pane, startOpen >= 0 && index === startOpen);
      });

      panes.forEach((pane) => {
        const header = pane.querySelector<HTMLButtonElement>(".kt-blocks-accordion-header");
        if (!header) return;

        header.setAttribute(
          "aria-expanded",
          pane.classList.contains("kt-accordion-pane-active") ? "true" : "false",
        );

        const onClick = (event: Event) => {
          event.preventDefault();
          const isOpen = pane.classList.contains("kt-accordion-pane-active");
          if (!allowMultiple) {
            panes.forEach((other) => setPaneOpen(other, false));
          }
          setPaneOpen(pane, !isOpen);
        };

        header.addEventListener("click", onClick);
        cleanups.push(() => header.removeEventListener("click", onClick));
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [html]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    root.querySelectorAll<HTMLImageElement>("img").forEach((img, index) => {
      if (!img.hasAttribute("loading")) {
        img.loading = index < 2 ? "eager" : "lazy";
      }
      if (!img.hasAttribute("decoding")) {
        img.decoding = "async";
      }
      if (!img.hasAttribute("fetchpriority") && index === 0) {
        img.fetchPriority = "high";
      }
    });

    const cleanups: Array<() => void> = [];

    root.querySelectorAll<HTMLElement>(".shot-slideshow").forEach((track) => {
      if (track.parentElement?.classList.contains("shot-slideshow-wrap")) return;

      const wrap = document.createElement("div");
      wrap.className = "shot-slideshow-wrap";
      track.parentNode?.insertBefore(wrap, track);
      wrap.appendChild(track);

      const mkBtn = (dir: "prev" | "next") => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `shot-slideshow-btn shot-slideshow-btn-${dir}`;
        btn.setAttribute(
          "aria-label",
          dir === "prev" ? "Previous screenshots" : "Next screenshots",
        );
        btn.innerHTML =
          dir === "prev"
            ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 5.5L9 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/></svg>'
            : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.5L15 12l-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        return btn;
      };

      const prev = mkBtn("prev");
      const next = mkBtn("next");
      wrap.appendChild(prev);
      wrap.appendChild(next);

      const scrollByPage = (direction: -1 | 1) => {
        const amount = Math.max(track.clientWidth * 0.85, 220);
        track.scrollBy({ left: direction * amount, behavior: "smooth" });
      };

      const syncDisabled = () => {
        const max = track.scrollWidth - track.clientWidth - 4;
        const scrollable =
          max > 8 || track.querySelectorAll("figure.shot").length > 1;
        prev.disabled = track.scrollLeft <= 4;
        next.disabled = track.scrollLeft >= Math.max(max, 0);
        wrap.classList.toggle("is-scrollable", scrollable);
      };

      const onPrev = () => scrollByPage(-1);
      const onNext = () => scrollByPage(1);
      prev.addEventListener("click", onPrev);
      next.addEventListener("click", onNext);
      track.addEventListener("scroll", syncDisabled, { passive: true });
      window.addEventListener("resize", syncDisabled);
      syncDisabled();

      cleanups.push(() => {
        prev.removeEventListener("click", onPrev);
        next.removeEventListener("click", onNext);
        track.removeEventListener("scroll", syncDisabled);
        window.removeEventListener("resize", syncDisabled);
        if (wrap.parentNode) {
          wrap.parentNode.insertBefore(track, wrap);
          wrap.remove();
        }
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [html]);

  return (
    <div
      ref={rootRef}
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
