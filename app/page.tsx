import Link from "next/link";

export default function Home() {
  return (
    <main className="page home">
      <p className="demo-label">Independent demonstration, synthetic data, not client work.</p>
      <h1>Mobile table fix demo</h1>
      <p>
        The same admin table, before and after a responsive fix. Open both on a
        phone, or in a 375px wide window, and look for the Edit and Delete buttons.
      </p>
      <div className="home-links">
        <Link href="/before">Before: buttons cut off</Link>
        <Link href="/after">After: buttons in view</Link>
      </div>
    </main>
  );
}
