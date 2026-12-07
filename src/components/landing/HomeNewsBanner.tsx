import Link from "next/link";

export default function HomeNewsBanner() {
  return (
    <aside className="home-news-banner" aria-label="Latest payment news">
      <Link href="/88ef">
        <span className="home-news-banner-label">News</span>
        <p className="home-news-banner-text">
          <strong>88EF deposit &amp; withdraw notice:</strong> Always generate a
          fresh QR / receiving account inside the app for each payment. Never
          reuse saved codes or send private transfers outside the order —
          uncredited funds may not be recoverable. JazzCash &amp; EasyPaisa
          when the tiles are live.
        </p>
      </Link>
    </aside>
  );
}
