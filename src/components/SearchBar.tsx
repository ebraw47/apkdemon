"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useTransition,
  type FormEvent,
} from "react";

export type SearchHit = {
  slug: string;
  title: string;
  excerpt: string;
  image?: { url: string; alt: string } | null;
};

interface SearchBarProps {
  className?: string;
  /** Compact header style vs full-width page style */
  variant?: "header" | "page" | "landing";
  initialQuery?: string;
  autoFocus?: boolean;
}

export default function SearchBar({
  className = "",
  variant = "header",
  initialQuery = "",
  autoFocus = false,
}: SearchBarProps) {
  const router = useRouter();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(initialQuery);
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setHits([]);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&limit=6`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = (await res.json()) as { results?: SearchHit[] };
        setHits(data.results ?? []);
        setOpen(true);
      } catch {
        /* aborted or network */
      }
    }, 180);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    setOpen(false);
    startTransition(() => {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    });
  }

  const shell =
    variant === "landing"
      ? "border-white/15 bg-white/10 text-white placeholder:text-white/45 focus-within:border-accent focus-within:bg-white/15"
      : variant === "page"
        ? "border-border-strong bg-surface text-white placeholder:text-muted focus-within:border-accent"
        : "border-border-strong bg-surface text-white placeholder:text-muted focus-within:border-accent";

  const size =
    variant === "page"
      ? "h-12 w-full max-w-xl text-base"
      : "h-10 w-full max-w-[13.5rem] text-sm sm:max-w-[16rem] md:max-w-[18rem]";

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <form role="search" onSubmit={onSubmit} className={`${size}`}>
        <label className="sr-only" htmlFor={`${listId}-input`}>
          Search apps and games
        </label>
        <div
          className={`flex h-full items-center gap-2 rounded-full border px-3 transition ${shell}`}
        >
          <svg
            className="h-4 w-4 shrink-0 opacity-70"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            id={`${listId}-input`}
            type="search"
            name="q"
            value={query}
            autoFocus={autoFocus}
            autoComplete="off"
            spellCheck={false}
            placeholder="Search apps & games…"
            aria-autocomplete="list"
            aria-controls={listId}
            aria-expanded={open && hits.length > 0}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => hits.length > 0 && setOpen(true)}
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:inherit"
          />
          {pending ? (
            <span className="text-[10px] uppercase tracking-wide text-muted">…</span>
          ) : null}
        </div>
      </form>

      {open && hits.length > 0 ? (
        <ul
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+0.4rem)] z-50 overflow-hidden rounded-xl border border-border-strong bg-surface shadow-xl"
        >
          {hits.map((hit) => (
            <li key={hit.slug} role="option">
              <Link
                href={`/${hit.slug}`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 transition hover:bg-surface-raised"
              >
                {hit.image ? (
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-surface-raised">
                    <Image
                      src={hit.image.url}
                      alt={hit.image.alt}
                      fill
                      className="object-contain p-0.5"
                      sizes="40px"
                    />
                  </span>
                ) : (
                  <span className="h-10 w-10 shrink-0 rounded-lg bg-surface-raised" />
                )}
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-white">
                    {hit.title}
                  </span>
                  {hit.excerpt ? (
                    <span className="mt-0.5 block truncate text-xs text-muted">
                      {hit.excerpt}
                    </span>
                  ) : null}
                </span>
              </Link>
            </li>
          ))}
          <li className="border-t border-border">
            <Link
              href={`/search?q=${encodeURIComponent(query.trim())}`}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 text-center text-xs font-semibold text-accent-bright hover:bg-surface-raised"
            >
              View all results
            </Link>
          </li>
        </ul>
      ) : null}
    </div>
  );
}
