
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Menu,
  X,
  Code2,
  Linkedin,
  Github,
} from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const items = [
  ["/", "Home"],
  ["/about", "About"],
  ["/skills", "Skills"],
  ["/experience", "Experience"],
  ["/projects", "Projects"],
  ["/certifications", "Certifications"],
  ["/resume", "Resume"],
  ["/contact", "Contact"],
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="
        portfolio-header
        sticky top-0 z-50
        border-b border-cyan-400/20
        bg-[#071322]/90
        backdrop-blur-xl
      "
    >
      <nav className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between gap-5">
        {/* Portfolio logo and name */}
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0"
        >
          <Code2 className="text-cyan-400" size={35} />

          <span>
            <b className="text-lg md:text-xl">
              Niranjan{" "}
              <span className="text-cyan-400">
                Ramesh
              </span>
            </b>

            <small className="block text-slate-300 text-[10px] md:text-xs">
              DevOps | DevSecOps | Release Engineer
            </small>
          </span>
        </Link>

        {/* Desktop navigation links */}
        <div className="hidden xl:flex gap-1 items-center">
          {items.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={
                "px-3 py-2 rounded-lg text-sm hover:text-cyan-300 " +
                (path === href
                  ? "border border-cyan-400 text-cyan-300"
                  : "text-slate-200")
              }
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Right-side controls */}
        <div className="ml-auto flex items-center gap-3">
          {/* Social media icons */}
          <div className="hidden md:flex gap-3 items-center">
            <a
              aria-label="LinkedIn"
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-300 transition-colors"
            >
              <Linkedin size={19} />
            </a>

            <a
              aria-label="GitHub"
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-300 transition-colors"
            >
              <Github size={19} />
            </a>
          </div>

          {/* Dark / Night mode switcher */}
          <ThemeToggle />

          {/* Mobile menu button */}
          <button
            type="button"
            className="xl:hidden text-slate-200 hover:text-cyan-300"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      {open && (
        <div className="xl:hidden grid grid-cols-2 sm:grid-cols-4 gap-2 p-4 border-t border-slate-700">
          {items.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="p-3 rounded bg-white/5 hover:bg-cyan-400/10 hover:text-cyan-300 transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}