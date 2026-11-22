
"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "day" | "night";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("day");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current =
      document.documentElement.getAttribute("data-theme");

    setTheme(current === "night" ? "night" : "day");
    setMounted(true);
  }, []);

  function toggleTheme() {
    const next: Theme =
      theme === "day" ? "night" : "day";

    document.documentElement.setAttribute(
      "data-theme",
      next
    );

    document.documentElement.style.colorScheme =
      next === "night" ? "dark" : "light";

    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Theme still changes if storage is unavailable.
    }

    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle"
      aria-label={
        mounted
          ? `Switch to ${theme === "day" ? "Night" : "Day"} Mode`
          : "Toggle theme"
      }
      suppressHydrationWarning
    >
      {mounted && theme === "night" ? (
        <>
          <Moon size={20} />
          <span>Night</span>
        </>
      ) : (
        <>
          <Sun size={20} />
          <span>Day</span>
        </>
      )}
    </button>
  );
}
