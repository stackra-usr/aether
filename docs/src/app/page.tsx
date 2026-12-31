import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: 48, fontFamily: "system-ui" }}>
      <h1>Aether</h1>
      <p>Write TypeScript. Ship native.</p>
      <Link href="/docs">Documentation →</Link>
    </main>
  );
}
