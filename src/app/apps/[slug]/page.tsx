import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 60;
/** No apps categories are published — every /apps/* slug is a hard 404. */
export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Apps catalog removed — all /apps/* URLs are hard 404s (Soft 404 cleanup). */
export function generateStaticParams() {
  return [] as Array<{ slug: string }>;
}

export async function generateMetadata(_props: PageProps): Promise<Metadata> {
  return { robots: { index: false, follow: false } };
}

export default async function AppsCategoryPage(_props: PageProps) {
  notFound();
}
