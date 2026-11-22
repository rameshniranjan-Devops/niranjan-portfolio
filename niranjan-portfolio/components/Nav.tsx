
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Code2,
  Github,
  Linkedin,
  Menu,
  X,
} from "lucide-react";

import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Certifications", href: "/certifications" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-5">
        <div className="flex items-center justify-between gap-5 min-h-20">
          <Link
            href="/"
            className="brand flex items-center gap-3 shrink-0"
            onClick={() => setMenuOpen(false)}
          >
            <Code2 className="brand-icon" size={34} />

            <span>
              <strong className="block text-lg leading-tight">
                Niranjan Ramesh
              </strong>

              <span className="brand-subtitle block text-xs mt-1">
                DevOps | DevSecOps | Release Engineer
              </span>
            </span>
          </Link>

          <div className="hidden xl:flex items-center gap-1">
            {links.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`nav-link ${
                    active ? "nav-link-active" : ""
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="social-link"
              >
                <Linkedin size={21} />
              </a>

              <a
                href="https://github.com/rameshniranjan-Devops"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="social-link"
              >
                <Github size={21} />
              </a>
            </div>

            <ThemeToggle />

            <button
              type="button"
              className="mobile-menu-button xl:hidden"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-nav xl:hidden pb-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`nav-link ${
                    pathname === link.href
                      ? "nav-link-active"
                      : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
