import type { Metadata, Viewport } from "next";
import JsonLd from "@/components/JsonLd";
import ScrollTopBottom from "@/components/ScrollTopBottom";
import SiteChatbotLoader from "@/components/SiteChatbotLoader";
import { manrope, spaceGrotesk } from "@/lib/fonts";
import { buildSiteMetadata, getSiteDescription, getSiteTitle } from "@/lib/seo";
import { buildSiteGraph } from "@/lib/schema/builders";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#050c0a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = buildSiteMetadata(
  getSiteTitle(),
  getSiteDescription()
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-PK"
      className={`h-full antialiased ${manrope.variable} ${spaceGrotesk.variable}`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden bg-background-top font-sans text-body">
        <JsonLd data={buildSiteGraph()} />
        {children}
        <ScrollTopBottom />
        <SiteChatbotLoader />
      </body>
    </html>
  );
}
