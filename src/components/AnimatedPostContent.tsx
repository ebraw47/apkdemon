"use client";

import { animate, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { easeOut } from "@/lib/motion";

interface AnimatedPostContentProps {
  html: string;
  className?: string;
}

/**
 * Renders post HTML with:
 * - Working FAQ accordion toggles (legacy Kadence markup still supported)
 * - Scroll-in Framer Motion on each top-level content block
 */
export default function AnimatedPostContent({
  html,
  className = "",
}: AnimatedPostContentProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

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
          ":scope > .wp-block-kadence-pane, :scope > .kt-accordion-pane"
        )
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
          pane.classList.contains("kt-accordion-pane-active") ? "true" : "false"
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
        const scrollable = max > 8 || track.querySelectorAll("figure.shot").length > 1;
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

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion) return;

    /** Skip heavy media strips — transforming them tanks scroll on image-heavy posts. */
    const shouldAnimate = (el: HTMLElement) => {
      if (
        el.classList.contains("shot-slideshow") ||
        el.classList.contains("shot-slideshow-wrap") ||
        el.classList.contains("shot-grid") ||
        el.classList.contains("shot-slideshow-note") ||
        el.tagName === "FIGURE"
      ) {
        return false;
      }
      if (el.querySelector(".shot-slideshow, .shot-grid, figure.shot")) {
        return false;
      }
      return true;
    };

    const blocks = (Array.from(root.children) as HTMLElement[]).filter(
      shouldAnimate,
    );
    if (blocks.length === 0) return;

    blocks.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(14px)";
    });

    const reveal = (el: HTMLElement, index: number) => {
      el.style.willChange = "opacity, transform";
      animate(
        el,
        { opacity: 1, y: 0 },
        {
          duration: 0.35,
          delay: Math.min(index * 0.02, 0.12),
          ease: easeOut,
        },
      ).then(() => {
        el.style.willChange = "auto";
        el.style.opacity = "";
        el.style.transform = "";
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const index = blocks.indexOf(el);
          reveal(el, index);
          observer.unobserve(el);
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" },
    );

    blocks.forEach((el) => observer.observe(el));

    const fallback = window.setTimeout(() => {
      blocks.forEach((el, index) => {
        if (el.style.opacity === "0") reveal(el, index);
      });
    }, 2500);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      blocks.forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
        el.style.willChange = "";
      });
    };
  }, [html, prefersReducedMotion]);

  return (
    <div
      ref={rootRef}
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
