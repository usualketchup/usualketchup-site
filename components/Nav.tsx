import Link from "next/link";
import site from "@/content/site.json";
import { isPlaceholder } from "@/content";

export default function Nav({ current }: { current?: "home" | "work" | "media-kit" }) {
  return (
    <nav className="nav" aria-label="Main">
      <Link href="/">{site.handle}</Link>
      <div className="nav-links">
        <Link href="/work" aria-current={current === "work" ? "page" : undefined}>Case studies</Link>
        <Link href="/#path">Experience</Link>
        {!isPlaceholder(site.latestLog.title) && <Link href="/#log">Build log</Link>}
        {site.showMediaKit && <Link href="/media-kit" aria-current={current === "media-kit" ? "page" : undefined}>Media kit</Link>}
        <Link href="/#contact" className="cta">Contact →</Link>
      </div>
    </nav>
  );
}
