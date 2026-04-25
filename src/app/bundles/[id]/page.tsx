import { notFound } from "next/navigation";
import { BundleDetailPage } from "@/components/bundles/BundleDetailPage";
import { allBundles, getBundleById } from "@/lib/bundles";

export function generateStaticParams() {
  return allBundles.map(b => ({ id: b.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bundle = getBundleById(id);
  if (!bundle) return { title: "Bundle Not Found — Nova Vapes" };
  return {
    title: `${bundle.name} — Nova Vapes Bundles`,
    description: bundle.tagline,
  };
}

export default async function BundlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bundle = getBundleById(id);
  if (!bundle) notFound();
  return <BundleDetailPage bundle={bundle} />;
}
