"use client";

import { useEffect, useState } from "react";
import { ThemeToggle } from "@/app/theme-toggle";

const sections = [
  ["expertise", "Expertise"],
  // Restore these entries with the corresponding sections in app/page.tsx.
  // ["career", "Career"],
  // ["portfolio", "Portfolio"],
] as const;

export default function HomeNavigation() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    function update() {
      setScrolled(window.scrollY > 0);
      const page = document.documentElement;
      const atEnd = window.scrollY + window.innerHeight >= page.scrollHeight - 2;
      const current = targets.findLast((section) => section && section.getBoundingClientRect().top <= 120);
      const hashTarget = targets.find((section) => section && `#${section.id}` === location.hash);
      const hashTop = hashTarget?.getBoundingClientRect().top ?? -1;
      const visibleHash = hashTop >= 0 && hashTop < window.innerHeight ? hashTarget?.id : undefined;
      const last = targets.findLast((section) => section !== null);
      const endSection = atEnd ? visibleHash ?? (window.scrollY > 0 ? last?.id : undefined) : undefined;
      setActive(endSection ?? current?.id ?? "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className="editorial-header" data-scrolled={scrolled || undefined}>
      <nav className="editorial-desktop-nav" aria-label="Portfolio sections">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
        ))}
      </nav>
      <details className="editorial-mobile-menu" onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}>
        <summary>Menu</summary>
        <nav aria-label="Portfolio sections">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
              onClick={(event) => {
                const menu = event.currentTarget.closest("details");
                if (menu) menu.open = false;
                document.getElementById(id)?.querySelector("h2")?.focus({ preventScroll: true });
              }}>{label}</a>
          ))}
        </nav>
      </details>
      <ThemeToggle />
    </header>
  );
}
