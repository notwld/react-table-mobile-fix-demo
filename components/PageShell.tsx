import Link from "next/link";
import type { ReactNode } from "react";

export function PageShell({ version, children }: { version: "before" | "after"; children: ReactNode }) {
  return (
    <main className="page">
      <p className="demo-label">Independent demonstration, synthetic data, not client work.</p>
      <header className="page-header">
        <h1>Team members</h1>
        <nav aria-label="Demo version" className="switcher">
          <Link href="/before" aria-current={version === "before" ? "page" : undefined}>Before</Link>
          <Link href="/after" aria-current={version === "after" ? "page" : undefined}>After</Link>
        </nav>
      </header>
      {children}
    </main>
  );
}
