import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Portfolio" };

export default function PortfolioPage() {
  return (
    <main className="main-page">
      <div className="preparation">
        <h1>Portfolio</h1>
        <p>The document is being prepared.</p>
        <Link className="document-link" href="/">Back to main</Link>
      </div>
    </main>
  );
}
