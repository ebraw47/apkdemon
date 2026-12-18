import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 60;

/** Apps hub removed — hard 404 instead of empty/soft-redirect page. */
export async function generateMetadata(): Promise<Metadata> {
  return { robots: { index: false, follow: false } };
}

export default function AppsPage() {
  notFound();
}
