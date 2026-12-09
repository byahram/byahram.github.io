import Link from "next/link";
import "./main.css";

const documents = [
  { title: "Portfolio", href: "/portfolio", icon: "folder" },
  { title: "Resume", href: "/resume", icon: "paper" },
] as const;

export default function Home() {
  return (
    <main className="landing-page site-container max-w-5xl">
      <nav className="landing-documents" aria-label="Documents">
        {documents.map(({ title, href, icon }) => (
          <Link className="landing-document" key={href} href={href}>
            <span className={`landing-icon landing-icon-${icon}`} aria-hidden="true" />
            {title}
          </Link>
        ))}
      </nav>
    </main>
  );
}
