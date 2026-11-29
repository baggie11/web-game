import { notFound } from "next/navigation";
import { districts, districtBySlug } from "@/content/districts";
import type { DistrictSlug } from "@/content/types";
import DistrictView from "@/components/DistrictView";

export function generateStaticParams() {
  return districts.map((d) => ({ slug: d.slug }));
}

export default async function DistrictPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!districts.some((d) => d.slug === slug)) notFound();
  return <DistrictView district={districtBySlug(slug as DistrictSlug)} />;
}
