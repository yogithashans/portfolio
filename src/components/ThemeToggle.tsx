import { Moon, Sun } from "lucide-react";
import { useState } from "react";

const ThemeToggle = () => {
  // index.html has already set the class, so read it rather than guess
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const label = dark ? "Switch to light mode" : "Switch to dark mode";

  const toggle = () => {
    document.documentElement.classList.toggle("dark", !dark);
    try {
      localStorage.setItem("theme", dark ? "light" : "dark");
    } catch {
      // Storage can be blocked; the toggle still works for this visit
    }
    setDark(!dark);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-fg/15 transition hover:border-accent hover:text-accent"
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
};

export default ThemeToggle;
