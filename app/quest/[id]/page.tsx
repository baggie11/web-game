import { notFound } from "next/navigation";
import { questById, quests } from "@/content";
import QuestView from "@/components/QuestView";

export function generateStaticParams() {
  return quests.map((q) => ({ id: q.id }));
}

export default async function QuestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const quest = questById(id);
  if (!quest) notFound();
  return <QuestView quest={quest} />;
}
