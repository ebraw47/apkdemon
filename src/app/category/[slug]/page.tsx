import { notFound, redirect } from "next/navigation";
import { findCatalogCategory } from "@/lib/categories";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function LegacyCategoryRedirect({ params }: PageProps) {
  const { slug } = await params;
  const catalog = findCatalogCategory(slug);
  if (catalog?.entry.href) {
    redirect(catalog.entry.href);
  }
  // Deleted genres/apps: real 404 (not a soft-redirect to casino)
  notFound();
}
