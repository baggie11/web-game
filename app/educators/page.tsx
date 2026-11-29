import Link from "next/link";
import { districts } from "@/content/districts";
import { minigames, questsForDistrict, minigamesForDistrict } from "@/content";

export const metadata = {
  title: "For educators and youth workers | Little Steps",
};

export default function EducatorsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="card p-5 sm:p-8">
        <p className="pill mb-2">For educators &amp; youth workers</p>
        <h1 className="font-display text-3xl font-bold sm:text-5xl">Notes behind the stories</h1>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed">
          Every story has a stated learning goal, discussion questions and a short facilitation note.
          Use them before or after a session — the game itself never asks players to disclose
          anything about themselves.
        </p>
        <p className="mt-3 text-sm font-bold text-brand">
          Content should be reviewed by a clinician, school counsellor or youth wellbeing specialist
          before classroom use. See CONTENT_REVIEW.md in the project.
        </p>
      </header>

      <nav aria-label="Jump to a district" className="flex flex-wrap gap-2">
        {districts.map((d) => (
          <a key={d.slug} href={`#${d.slug}`} className="chunky-btn">{d.name}</a>
        ))}
      </nav>

      {districts.map((d) => (
        <section key={d.slug} id={d.slug} className="card scroll-mt-24 p-5 sm:p-7">
          <h2 className="font-display text-2xl font-bold">{d.name}</h2>
          <p className="text-sm font-bold text-brand">{d.theme}</p>
          <h3 className="mt-4 font-display text-lg font-bold">Stories</h3>
          <ul className="mt-2 grid gap-3 md:grid-cols-2">
            {questsForDistrict(d.slug).map((q) => (
              <li key={q.id} className="rounded-2xl border-2 border-line bg-surface-2 p-4">
                <Link href={`/educators/quest/${q.id}`} className="font-display text-lg font-bold text-brand underline">
                  {q.title}
                </Link>
                <p className="mt-1 text-sm font-bold">Goal: {q.learningGoal}</p>
                <p className="mt-1 text-sm text-muted">
                  {q.educatorNotes.discussionQuestions[0]}
                </p>
              </li>
            ))}
          </ul>
          <h3 id={`game-${d.slug}`} className="mt-5 font-display text-lg font-bold">Skill games</h3>
          <ul className="mt-2 grid gap-2 md:grid-cols-2">
            {minigamesForDistrict(d.slug).map((m) => (
              <li key={m.id} id={`game-${m.id}`} className="scroll-mt-24 rounded-2xl border-2 border-line bg-surface-2 p-3 text-sm">
                <Link href={`/minigame/${m.slug}`} className="font-bold text-brand underline">{m.title}</Link>
                <p className="text-muted">{m.learningGoal}</p>
                <p className="mt-1 text-xs font-bold">Questions: {m.educatorNotes.discussionQuestions.join(" · ")}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="card p-5 sm:p-7">
        <h2 className="font-display text-2xl font-bold">Using the game with a group</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Players choose their own avatar and name; no account is created.</li>
          <li>Choices are about how to respond to a fictional character. There is no profile of the player.</li>
          <li>Reassure the group that different branches exist and replays are expected.</li>
          <li>Don&apos;t ask players to share personal experiences. Discussion questions are about the scenarios.</li>
          <li>Total content: {districts.length} districts, {districts.reduce((n, d) => n + questsForDistrict(d.slug).length, 0)} stories and {minigames.length} skill games.</li>
        </ul>
      </section>
    </div>
  );
}
