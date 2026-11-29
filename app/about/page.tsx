import Link from "next/link";

export const metadata = {
  title: "Privacy & content notes | Little Steps",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <header className="card p-5 sm:p-8">
        <p className="pill mb-2">The small print, in plain words</p>
        <h1 className="font-display text-3xl font-bold sm:text-5xl">Privacy &amp; content notes</h1>
        <p className="mt-3 text-lg leading-relaxed">
          Little Steps is a game about learning useful moves. It is an educational game, not a
          medical tool.
        </p>
      </header>

      <section className="card p-5 sm:p-7">
        <h2 className="font-display text-2xl font-bold">Your data stays on your device</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed">
          <li>No accounts, no sign-in, no analytics and no third-party trackers.</li>
          <li>Progress and journal entries are saved in your browser&apos;s local storage only.</li>
          <li>Nothing is analysed, scored, uploaded or sent anywhere by the game.</li>
          <li>Fonts are the only external request.</li>
          <li>You can export your save and erase everything in Settings.</li>
          <li>If storage is blocked, the game still works for the current session.</li>
        </ul>
      </section>

      <section className="card p-5 sm:p-7">
        <h2 className="font-display text-2xl font-bold">What the game does not do</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed">
          <li>It does not measure your mood, stress, personality or mental health.</li>
          <li>It does not give a character a diagnosis or label.</li>
          <li>It does not tell you what someone else is feeling beyond what the story says.</li>
          <li>It does not promise that any tip or skill will fix something.</li>
          <li>It does not punish you for a choice — every answer is a learning moment.</li>
        </ul>
      </section>

      <section className="card p-5 sm:p-7">
        <h2 className="font-display text-2xl font-bold">Audio, fonts and access</h2>
        <p className="mt-2 leading-relaxed">
          Sound is off by default and is purely decorative: a short generated chime on a correct
          bounce, a new find or a button press. Every sound has a text equivalent on screen, so no
          information is carried by audio alone. There are no voice tracks to caption.
        </p>
        <p className="mt-2 leading-relaxed">
          You can switch themes, ask for a dyslexia-friendly font, enlarge text, and reduce motion in
          Settings. The game follows your device preference by default. Every interaction works with
          a keyboard, and drag-style games have tap and arrow-key alternatives.
        </p>
      </section>

      <section className="card p-5 sm:p-7">
        <h2 className="font-display text-2xl font-bold">Content review</h2>
        <p className="mt-2 leading-relaxed">
          Content was written for young people with a warm, non-clinical tone. Items we were unsure
          about are listed in CONTENT_REVIEW.md in the project. We recommend review by a clinician,
          school counsellor or youth wellbeing specialist before classroom use.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/educators" className="chunky-btn">Educator notes</Link>
        </div>
      </section>
    </div>
  );
}
