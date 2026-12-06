import Link from "next/link";
import site from "@/content/site.json";

export default function Nav({ current }: { current?: "home" | "media-kit" }) {
  return (
    <nav className="nav" aria-label="Main">
      <Link href="/">{site.handle}</Link>
      <div className="nav-links">
        <Link href="/#work">Work</Link>
        <Link href="/#log">Build log</Link>
        <Link href="/media-kit" aria-current={current === "media-kit" ? "page" : undefined}>Media kit</Link>
        <Link href="/#contact" className="cta">Contact →</Link>
      </div>
    </nav>
  );
}
