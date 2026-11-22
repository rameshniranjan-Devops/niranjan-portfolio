
"use client";

import { useEffect, useState } from "react";
import { Moon, MoonStar } from "lucide-react";

type Theme = "dark" | "night";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const current =
      document.documentElement.dataset.theme === "night"
        ? "night"
        : "dark";

    setTheme(current);
  }, []);

  function changeTheme() {
    const next = theme === "dark" ? "night" : "dark";

    document.documentElement.dataset.theme = next;
    setTheme(next);

    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Theme still works when storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      onClick={changeTheme}
      aria-label={`Switch to ${
        theme === "dark" ? "night" : "dark"
      } mode`}
      title={`Current theme: ${theme}`}
      className="
        flex shrink-0 items-center gap-2
        rounded-xl border border-cyan-400/30
        bg-slate-800/50 px-3 py-2
        text-sm font-medium text-slate-200
        transition-all duration-300
        hover:border-cyan-400
        hover:bg-cyan-400/10
        hover:text-cyan-300
      "
    >
      {theme === "dark" ? (
        <Moon size={18} />
      ) : (
        <MoonStar size={18} />
      )}

      <span className="hidden sm:inline">
        {theme === "dark" ? "Dark" : "Night"}
      </span>
    </button>
  );
}