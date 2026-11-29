"use client";

import Link from "next/link";
import { FormEvent, useEffect, useId, useMemo, useRef, useState } from "react";
import ChatRobot from "@/components/ChatRobot";
import type { ChatGame } from "@/lib/chatbot-catalog";
import {
  answerChat,
  CHAT_SUGGESTIONS,
  welcomeMessage,
  type ChatReply,
} from "@/lib/chatbot-kb";

type ChatMessage = {
  id: string;
  role: "bot" | "user";
  reply: ChatReply;
};

const EMPTY_GAMES: ChatGame[] = [];

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

interface SiteChatbotProps {
  games?: ChatGame[];
}

export default function SiteChatbot({ games = EMPTY_GAMES }: SiteChatbotProps) {
  const panelId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const gamesKey = useMemo(
    () => games.map((g) => g.slug).join("|"),
    [games]
  );
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome",
      role: "bot",
      reply: welcomeMessage(games),
    },
  ]);
  const [greeting, setGreeting] = useState(true);

  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        role: "bot",
        reply: welcomeMessage(games),
      },
    ]);
    // Only re-seed welcome when the published game set changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- gamesKey is the stable fingerprint
  }, [gamesKey]);

  useEffect(() => {
    if (open) {
      setGreeting(false);
      return;
    }
    const t = window.setTimeout(() => setGreeting(true), 400);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  function sendText(raw: string) {
    const text = raw.trim();
    if (!text) return;

    setMessages((prev) => [
      ...prev,
      { id: newId(), role: "user", reply: { text } },
      { id: newId(), role: "bot", reply: answerChat(text, games) },
    ]);
    setInput("");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    sendText(input);
  }

  return (
    <div className="site-chatbot fixed bottom-5 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-8 sm:right-6">
      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label="APK Demon robot chatbot"
          className="site-chatbot-panel flex h-[min(30rem,72vh)] w-[min(22.5rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.35rem] border border-accent/30 bg-[#07110f]/95 shadow-[0_22px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl"
        >
          <div className="relative overflow-hidden border-b border-white/5 px-4 py-3.5">
            <div
              className="pointer-events-none absolute inset-0 opacity-80"
              style={{
                background:
                  "radial-gradient(ellipse 80% 120% at 0% 0%, rgba(52,211,153,0.28), transparent 55%), linear-gradient(120deg, #0d1916, #050c0a 70%)",
              }}
            />
            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black/25 ring-1 ring-accent/30">
                  <ChatRobot waving size="sm" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold tracking-tight text-white">
                    Demon Bot
                  </p>
                  <p className="flex items-center gap-1.5 text-[11px] text-accent-bright">
                    <span className="site-chatbot-online h-1.5 w-1.5 rounded-full bg-accent" />
                    Online · waves hello
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-muted transition hover:border-accent/40 hover:text-white"
                aria-label="Close chat"
              >
                ✕
              </button>
            </div>
          </div>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto px-3 py-3 [scrollbar-width:thin]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "bot" ? (
                  <span className="mt-0.5 shrink-0">
                    <ChatRobot size="sm" />
                  </span>
                ) : null}
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "rounded-br-md bg-gradient-to-br from-accent to-accent-dim text-ink shadow-[0_8px_20px_rgba(52,211,153,0.25)]"
                      : "rounded-bl-md border border-white/8 bg-surface-raised/90 text-body shadow-sm"
                  }`}
                >
                  <p>{msg.reply.text}</p>
                  {msg.reply.links && msg.reply.links.length > 0 ? (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {msg.reply.links.map((link) =>
                        link.href.startsWith("mailto:") ? (
                          <a
                            key={link.href + link.label}
                            href={link.href}
                            className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent-bright transition hover:bg-accent/20"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            key={link.href + link.label}
                            href={link.href}
                            className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent-bright transition hover:bg-accent/20"
                            onClick={() => setOpen(false)}
                          >
                            {link.label}
                          </Link>
                        )
                      )}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/5 bg-black/20 px-3 pt-2">
            <div className="flex flex-wrap gap-1.5 pb-2">
              {CHAT_SUGGESTIONS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendText(chip)}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-muted transition hover:border-accent/40 hover:text-accent-bright"
                >
                  {chip}
                </button>
              ))}
            </div>
            <form onSubmit={onSubmit} className="flex gap-2 pb-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask the robot…"
                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-surface px-3 py-2.5 text-sm text-white outline-none placeholder:text-muted focus:border-accent/50 focus:ring-2 focus:ring-accent/25"
                autoComplete="off"
              />
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-br from-accent-bright to-accent px-3.5 py-2.5 text-sm font-semibold text-ink shadow-[0_8px_18px_rgba(52,211,153,0.3)] transition hover:brightness-110"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      ) : null}

      <div className="relative">
        {!open && greeting ? (
          <div className="site-chatbot-bubble pointer-events-none absolute bottom-[calc(100%+0.65rem)] right-0 whitespace-nowrap rounded-2xl rounded-br-md border border-accent/30 bg-surface/95 px-3 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur-md">
            Hi! Need help? 👋
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Close chatbot" : "Open Demon Bot"}
          className="site-chatbot-launcher group relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-accent/40 bg-gradient-to-br from-[#13241f] via-[#0d1916] to-[#050c0a] shadow-[0_12px_36px_rgba(0,0,0,0.5),0_0_0_4px_rgba(52,211,153,0.12)] transition hover:scale-105 hover:border-accent hover:shadow-[0_14px_40px_rgba(52,211,153,0.28)]"
        >
          <span className="site-chatbot-ring pointer-events-none absolute inset-0 rounded-full" />
          <ChatRobot waving={!open} size="lg" />
        </button>
      </div>
    </div>
  );
}
