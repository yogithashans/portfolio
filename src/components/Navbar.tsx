import { Download } from "lucide-react";
import { profile } from "../data/content";

const links = [
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Education", "#education"],
];

const Navbar = () => (
  <header className="sticky top-0 z-50 border-b border-slate-900/10 bg-paper/85 backdrop-blur">
    <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
      <a href="#top" className="text-lg font-extrabold tracking-tight">
        {profile.name}
      </a>
      <ul className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
        {links.map(([label, href]) => (
          <li key={href}>
            <a href={href} className="transition-colors hover:text-brand">{label}</a>
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        {profile.resumeUrl && (
          <a href={profile.resumeUrl} download className="btn-light !px-4 !py-2">
            Resume <Download size={15} />
          </a>
        )}
        <a href="#contact" className="btn-brand shrink-0 !px-4 !py-2">Hire me</a>
      </div>
    </nav>
  </header>
);

export default Navbar;
