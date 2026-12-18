import { BRAND } from "@/lib/brand";
import type { ChatGame } from "@/lib/chatbot-catalog";

export type ChatReply = {
  text: string;
  links?: Array<{ label: string; href: string }>;
};

export const CHAT_SUGGESTIONS = [
  "Deposit",
  "Withdrawal",
  "Contact information",
  "Games list",
] as const;

function gameLinks(games: ChatGame[]) {
  return [
    ...games.map((g) => ({ label: `${g.name} guide`, href: g.href })),
    { label: "All casino guides", href: "/games/casino" },
  ];
}

function findMentionedGame(q: string, games: ChatGame[]): ChatGame | undefined {
  const lower = q.toLowerCase();
  return games.find((g) =>
    g.matchKeys.some((key) => key.length >= 2 && lower.includes(key))
  );
}

function gamesListReply(games: ChatGame[]): ChatReply {
  if (games.length === 0) {
    return {
      text: "No game guides are published yet. Check back soon, or browse Games in the menu.",
      links: [{ label: "Browse games", href: "/games/casino" }],
    };
  }

  const names = games.map((g) => g.name).join(", ");
  return {
    text: `Current guides on APK Demon: ${names}. Tap a game below for the full install and payment notes.`,
    links: gameLinks(games),
  };
}

function depositReply(q: string, games: ChatGame[]): ChatReply {
  const game = findMentionedGame(q, games);
  if (game) {
    return {
      text: `${game.name}: ${game.depositNote}`,
      links: [{ label: `${game.name} guide`, href: game.href }],
    };
  }

  if (games.length === 0) {
    return {
      text: "Deposit steps live inside each game app. Publish a guide under content/posts and I’ll pull the deposit notes automatically.",
      links: [{ label: "Browse games", href: "/games/casino" }],
    };
  }

  return {
    text: `Deposit methods differ by title (USDT, QR, JazzCash, EasyPaisa, etc.). Ask “deposit ${games[0].name}” for a specific game, or open a guide:`,
    links: gameLinks(games),
  };
}

function withdrawReply(q: string, games: ChatGame[]): ChatReply {
  const game = findMentionedGame(q, games);
  if (game) {
    return {
      text: `${game.name}: ${game.withdrawNote}`,
      links: [{ label: `${game.name} guide`, href: game.href }],
    };
  }

  return {
    text: `Withdrawals are handled inside each game — not by ${BRAND.name}. Ask “withdraw ${games[0]?.name || "GAME"}” for guide notes, or open a title below.`,
    links: gameLinks(games),
  };
}

export function answerChat(input: string, games: ChatGame[] = []): ChatReply {
  const q = input.trim();
  if (!q) {
    return {
      text: `Ask about deposit, withdrawal, contact information, or the games list. Desk email: ${BRAND.email}.`,
      links: [
        { label: "Contact us", href: "/contact-us" },
        { label: "Games", href: "/games/casino" },
      ],
    };
  }

  // Contact first (before "support" style deposit confusion)
  if (
    /\b(contact|email|mail|inbox|reach|admin\s*email|helpline|contact\s+information|get\s+in\s+touch)\b/i.test(
      q
    )
  ) {
    return {
      text: `Contact information: ${BRAND.email}. We help with guide corrections — we do not process deposits/withdrawals or recover game accounts.`,
      links: [
        { label: "Contact page", href: "/contact-us" },
        { label: `Email ${BRAND.email}`, href: `mailto:${BRAND.email}` },
      ],
    };
  }

  if (
    /\b(games?\s+list|list\s+of\s+games|available\s+games|which\s+games|all\s+games|game\s+guides|what\s+games|show\s+(me\s+)?games)\b/i.test(
      q
    )
  ) {
    return gamesListReply(games);
  }

  if (/\b(withdraw|withdrawal|cash\s*out|cashout|payout|redeem)\b/i.test(q)) {
    return withdrawReply(q, games);
  }

  if (
    /\b(deposit|top\s*up|topup|recharge|add\s*(money|funds|balance)|usdt|trc20|jazz\s*cash|easypaisa|raast)\b/i.test(
      q
    )
  ) {
    return depositReply(q, games);
  }

  // Named game without deposit/withdraw keyword
  const mentioned = findMentionedGame(q, games);
  if (mentioned) {
    const facts = [
      mentioned.version ? `Version ${mentioned.version}` : null,
      mentioned.size ? mentioned.size : null,
      mentioned.platform || null,
    ]
      .filter(Boolean)
      .join(" · ");

    return {
      text: `${mentioned.name}: ${mentioned.excerpt}${facts ? ` (${facts})` : ""}. Ask about deposit or withdrawal for payment notes.`,
      links: [
        { label: `Open ${mentioned.name}`, href: mentioned.href },
        ...(mentioned.downloadLabel
          ? [{ label: mentioned.downloadLabel, href: mentioned.href }]
          : []),
      ],
    };
  }

  if (
    /\b(admin|owner|founder|editor|team|who\s+(are\s+you|runs)|who\s+we\s+are|about\s+(you|the\s+site))\b/i.test(
      q
    )
  ) {
    return {
      text: `APK Demon is a small editorial team in ${BRAND.foundingLocation}. We document apps/games — we do not operate them or hold player funds.`,
      links: [{ label: "Who we are", href: "/who-we-are" }],
    };
  }

  if (/\b(18\+|under\s*18|responsible\s+gam|adult|minor)\b/i.test(q)) {
    return {
      text: "Real-money guides are 18+ only. Under 18 is not allowed.",
      links: [{ label: "Responsible gaming", href: "/responsible-gaming" }],
    };
  }

  if (/\b(download|apk|install|sideload)\b/i.test(q)) {
    return {
      text: "Open a game guide → tap Download APK → allow Install unknown apps → install. Prefer our guide button over random WhatsApp files.",
      links: gameLinks(games),
    };
  }

  if (/\b(games?|casino|catalog)\b/i.test(q)) {
    return gamesListReply(games);
  }

  if (/^(hi|hello|hey|salam|assalam)\b/i.test(q)) {
    return welcomeMessage(games);
  }

  if (/^(thanks|thank\s*you|thx|ok|okay)\b/i.test(q)) {
    return {
      text: "You're welcome. Ask about deposit, withdrawal, contact, or games anytime.",
      links: [{ label: "Contact us", href: "/contact-us" }],
    };
  }

  return {
    text: `I auto-read every game guide on the site. Ask about deposit, withdrawal, contact (${BRAND.email}), or games list.`,
    links: [
      { label: "Contact us", href: "/contact-us" },
      { label: "Games list", href: "/games/casino" },
    ],
  };
}

export function welcomeMessage(games: ChatGame[] = []): ChatReply {
  const count = games.length;
  const preview =
    count > 0
      ? `I currently know ${count} guide${count === 1 ? "" : "s"}: ${games
          .map((g) => g.name)
          .slice(0, 6)
          .join(", ")}${count > 6 ? "…" : ""}.`
      : "New guides appear here automatically when you publish them.";

  return {
    text: `Welcome to ${BRAND.name}. Ask about deposit, withdrawal, contact information, or the games list. ${preview}`,
    links: [
      { label: "Games list", href: "/games/casino" },
      { label: "Contact", href: "/contact-us" },
      { label: `Email ${BRAND.email}`, href: `mailto:${BRAND.email}` },
    ],
  };
}
