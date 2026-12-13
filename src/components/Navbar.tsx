import { Download } from "lucide-react";
import { profile } from "../data/content";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["Work", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
];

const Navbar = () => (
  <header className="sticky top-3 z-50 mx-auto mb-6 mt-3 max-w-3xl px-4">
    <nav className="flex items-center justify-between gap-3 rounded-full border border-fg/10 bg-panel/80 py-2 pl-5 pr-2 backdrop-blur">
      <a href="#top" className="font-display text-lg font-bold">
        {profile.firstName}
        <span className="text-accent">.</span>
      </a>
      <ul className="hidden gap-7 text-sm text-muted sm:flex">
        {links.map(([label, href]) => (
          <li key={href}>
            <a href={href} className="transition-colors hover:text-fg">{label}</a>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        {profile.resumeUrl && (
          <a href={profile.resumeUrl} download className="flex items-center gap-1.5 rounded-full border border-fg/15 px-4 py-2 text-sm">
            Resume <Download size={14} />
          </a>
        )}
        <a href="#contact" className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-onaccent transition hover:brightness-110">
          Hire me
        </a>
      </div>
    </nav>
  </header>
);

export default Navbar;
