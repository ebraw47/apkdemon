export type PostComment = {
  author: string;
  rating: number;
  date: string;
  body: string;
};

const COMMENTS_BY_SLUG: Record<
  string,
  { version?: string; comments: PostComment[] }
> = {
  "2jbet": {
    comments: [
      {
        author: "Usman A.",
        rating: 5,
        date: "2026-10-16",
        body: "Black and gold UI looks clean. JazzCash was under maintenance so I deposited with USDT from Binance — credited after one confirm.",
      },
      {
        author: "Nimra S.",
        rating: 4,
        date: "2026-10-15",
        body: "Phone login with +92 worked first try. EasyPaisa still shows maintenance on withdraw, so I cashed out via USDT without issues.",
      },
      {
        author: "Farhan K.",
        rating: 5,
        date: "2026-10-14",
        body: "Deposit bonus chips on Rs 300 were nice. Raast QR also worked when I did not want to wait for JazzCash to come back.",
      },
      {
        author: "Hiba R.",
        rating: 4,
        date: "2026-10-13",
        body: "WhatsApp channel banner is useful for payment updates. Stick to the referral APK link — random files are risky.",
      },
    ],
  },
  y999: {
    version: "2.4.8",
    comments: [
      {
        author: "Hassan R.",
        rating: 5,
        date: "2026-10-12",
        body: "Aviator and Teen Patti both load fine on my 4GB phone. USDT TRC20 deposit hit in under a minute after Binance confirm.",
      },
      {
        author: "Ayesha K.",
        rating: 4,
        date: "2026-10-10",
        body: "Lobby looks clean with the green dark theme. No Wallet and JazzCash both worked for me — crypto tab is the new default I use now.",
      },
      {
        author: "Bilal M.",
        rating: 5,
        date: "2026-10-08",
        body: "Referral agent page is clear. Installed from the referral link, signup OTP was instant. Withdrawal to EasyPaisa took about 15 minutes.",
      },
      {
        author: "Sana T.",
        rating: 4,
        date: "2026-10-05",
        body: "English/Urdu switch helps. Slots and Ludo Quick are good for short sessions. Just stick to the official download link.",
      },
      {
        author: "Omar F.",
        rating: 5,
        date: "2026-10-02",
        body: "Mission bonus and VIP club promos match what the app shows. Support chat answered my deposit TxID question same day.",
      },
    ],
  },
};

export function getPostComments(slug: string): {
  version?: string;
  comments: PostComment[];
} {
  return COMMENTS_BY_SLUG[slug] ?? { comments: [] };
}
