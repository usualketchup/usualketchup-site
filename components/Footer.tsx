import site from "@/content/site.json";

export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {site.name} · @{site.handle}</span>
      <span>Nothing on this site is financial advice.</span>
    </footer>
  );
}
