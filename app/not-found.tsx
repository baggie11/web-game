import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card mx-auto max-w-xl p-8 text-center">
      <p className="pill mb-3">Off the map</p>
      <h1 className="font-display text-3xl font-bold">We can&apos;t find that path</h1>
      <p className="mt-2 text-muted">Let&apos;s head back to town.</p>
      <Link href="/map" className="chunky-btn primary mt-5">Back to the map</Link>
    </div>
  );
}
