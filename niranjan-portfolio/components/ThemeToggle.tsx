
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

type Theme = "day" | "night";

export default function ThemeToggle({ enabled = true }: { enabled?: boolean }) {
  const [theme, setTheme] = useState<Theme>("day");
  const [mounted, setMounted] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!enabled) {
      document.documentElement.setAttribute("data-theme", "day");
      document.documentElement.style.colorScheme = "light";
      setTheme("day");
      setMounted(true);
      return;
    }
    const current =
      document.documentElement.getAttribute("data-theme");

    setTheme(current === "night" ? "night" : "day");
    setMounted(true);
  }, [enabled]);

  function toggleTheme() {
    if (!enabled) return;
    const next: Theme = theme === "day" ? "night" : "day";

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

  if (!enabled) return null;

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      className="theme-icon-toggle"
      aria-label={
        mounted
          ? `Switch to ${theme === "day" ? "Night" : "Day"} Mode`
          : "Toggle theme"
      }
      title={
        mounted
          ? `Switch to ${theme === "day" ? "Night" : "Day"} Mode`
          : "Toggle theme"
      }
      suppressHydrationWarning
      whileHover={reduceMotion ? undefined : { scale: 1.1 }}
      whileTap={reduceMotion ? undefined : { scale: 0.9 }}
    >
      {mounted ? (
        <AnimatePresence mode="wait" initial={false}>
          {theme === "day" ? (
            <motion.span
              key="sun"
              initial={reduceMotion ? false : { opacity: 0, rotate: -90, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, rotate: 90, scale: 0.5 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
            >
              <Sun size={26} strokeWidth={2.4} />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={reduceMotion ? false : { opacity: 0, rotate: 90, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, rotate: -90, scale: 0.5 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
            >
              <Moon size={25} strokeWidth={2.4} />
            </motion.span>
          )}
        </AnimatePresence>
      ) : (
        <span className="theme-icon-placeholder" aria-hidden="true" />
      )}
    </motion.button>
  );
}
