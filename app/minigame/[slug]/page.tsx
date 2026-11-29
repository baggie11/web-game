import { notFound } from "next/navigation";
import { minigames, minigameBySlug } from "@/content";
import MinigameView from "@/components/MinigameView";

export function generateStaticParams() {
  return minigames.map((m) => ({ slug: m.slug }));
}

export default async function MinigamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = minigameBySlug(slug);
  if (!game) notFound();
  return <MinigameView game={game} />;
}
