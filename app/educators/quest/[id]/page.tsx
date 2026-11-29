import Link from "next/link";
import { notFound } from "next/navigation";
import { questById, quests } from "@/content";
import { districtBySlug } from "@/content/districts";

export function generateStaticParams() {
  return quests.map((q) => ({ id: q.id }));
}

const label = (kind: string) =>
  kind === "supportive"
    ? "Supportive"
    : kind === "could-be-more-supportive"
      ? "Could be more supportive"
      : "A tricky one";

export default async function EducatorQuestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const quest = questById(id);
  if (!quest) notFound();
  const district = districtBySlug(quest.district);

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <nav aria-label="Breadcrumb" className="text-sm font-bold text-muted">
        <Link href="/educators" className="underline">← All educator notes</Link>
      </nav>

      <header className="card p-5 sm:p-8">
        <p className="pill mb-2">Educator notes · {district.name}</p>
        <h1 className="font-display text-3xl font-bold sm:text-5xl">{quest.title}</h1>
        <p className="mt-2 text-lg text-muted">{quest.summary}</p>
        <p className="mt-3">
          <strong>Character:</strong> {quest.character.name}, {quest.character.age}
          {quest.character.pronouns ? ` (${quest.character.pronouns})` : ""}. {quest.character.background} {quest.character.arc}
        </p>
        <p className="mt-2"><strong>Estimated time:</strong> {quest.estimatedMinutes} minutes</p>
      </header>

      <section className="card p-5 sm:p-7">
        <h2 className="font-display text-2xl font-bold">Learning goals</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {quest.educatorNotes.learningGoals.map((g) => <li key={g}>{g}</li>)}
        </ul>
        <h2 className="mt-5 font-display text-2xl font-bold">Discussion questions</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {quest.educatorNotes.discussionQuestions.map((g) => <li key={g}>{g}</li>)}
        </ul>
        {quest.educatorNotes.facilitationTips && (
          <>
            <h2 className="mt-5 font-display text-2xl font-bold">Facilitation tips</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {quest.educatorNotes.facilitationTips.map((g) => <li key={g}>{g}</li>)}
            </ul>
          </>
        )}
        <p className="mt-5 text-sm text-muted">
          Discussion is about the fictional scenario. Avoid inviting players to disclose personal
          experiences.
        </p>
      </section>

      <section className="card p-5 sm:p-7">
        <h2 className="font-display text-2xl font-bold">Story map</h2>
        <p className="text-sm text-muted">Players see options in a rotated order; branches are chosen by the player.</p>
        <ol className="mt-4 space-y-4">
          {quest.beats.map((beat) => (
            <li key={beat.id} className="rounded-2xl border-2 border-line bg-surface-2 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-brand">{beat.id} · {beat.speaker}</p>
              <p className="mt-1 font-semibold">{beat.text}</p>
              <ul className="mt-3 space-y-2">
                {beat.options.map((o) => (
                  <li key={o.id} className="rounded-xl border-2 border-line bg-surface p-3 text-sm">
                    <p><strong>{o.text}</strong></p>
                    <p className="mt-1"><span className="pill">{label(o.feedback.kind)}</span> {o.feedback.explanation}</p>
                    {o.nextBeatId && <p className="mt-1 text-xs text-muted">→ continues at {o.nextBeatId}</p>}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <Link href={`/quest/${quest.id}`} className="chunky-btn primary">Open the player version</Link>
    </div>
  );
}
