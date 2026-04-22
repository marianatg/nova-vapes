import { notFound } from "next/navigation";
import { CategoryPage } from "@/components/category/CategoryPage";
import { categoryMeta } from "@/lib/data";

const validSlugs = ["devices", "pods", "eliquids"];

export function generateStaticParams() {
  return validSlugs.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = categoryMeta[slug];
  if (!meta) return {};
  return { title: `${meta.title} — Nova Vapes`, description: meta.description };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!validSlugs.includes(slug)) notFound();
  return <CategoryPage slug={slug} />;
}
