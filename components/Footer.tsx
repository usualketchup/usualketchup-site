import Link from "next/link";
import site from "@/content/site.json";
import { audiences } from "@/content";

const personal = site.socials.filter((s) => !["LinkedIn", "GitHub"].includes(s.label));

export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {site.name} · @{site.handle}</span>
      <nav aria-label="More pages" className="footer-links">
        {audiences.map((a) => <Link key={a.slug} href={`/${a.slug}`}>{a.nav}</Link>)}
        {personal.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
      </nav>
      <span>Nothing on this site is financial advice.</span>
    </footer>
  );
}
