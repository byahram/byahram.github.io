import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Resume" };

export default function ResumePage() {
  return (
    <main className="main-page">
      <div className="preparation">
        <h1>Resume</h1>
        <p>The document is being prepared.</p>
        <Link className="document-link" href="/">Back to main</Link>
      </div>
    </main>
  );
}
