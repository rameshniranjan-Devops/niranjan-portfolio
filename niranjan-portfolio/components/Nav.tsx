
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { FaLinkedin, FaGithub } from "react-icons/fa";
import { Code2, Menu, X } from "lucide-react";

import AdminIcon from "@/components/AdminIcon";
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

export default function Nav({ themeEnabled = true, resumeEnabled = true }: { themeEnabled?: boolean; resumeEnabled?: boolean }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-5">

        <div className="flex items-center justify-between gap-4 min-h-20">

          {/* =====================================
              PORTFOLIO LOGO AND NAME
          ===================================== */}
          <Link
            href="/"
            className="brand flex items-center gap-3 shrink-0"
            onClick={() => setMenuOpen(false)}
          >
            <Code2
              className="brand-icon"
              size={34}
            />

            <span>
              <strong className="block text-lg leading-tight">
                Niranjan Ramesh
              </strong>

              <span className="brand-subtitle hidden sm:block text-xs mt-1">
                DevOps | DevSecOps | Release Engineer
              </span>
            </span>
          </Link>

          {/* =====================================
              DESKTOP NAVIGATION LINKS
          ===================================== */}
          <div className="hidden xl:flex items-center gap-1">
            {links.filter(link => resumeEnabled || link.href !== "/resume").map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={
                    active ? "page" : undefined
                  }
                  className={`nav-link ${
                    active ? "nav-link-active" : ""
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* =====================================
              SOCIAL ICONS AND THEME TOGGLE
          ===================================== */}
          <div className="navbar-social-icons flex items-center gap-2 sm:gap-5 xl:gap-6 shrink-0">

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/niranjan-ramesh-290192/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="linkedin-link max-sm:!hidden"
            >
              <FaLinkedin size={27} />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/rameshniranjan-Devops"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="github-link max-sm:!hidden"
            >
              <FaGithub size={28} />
            </a>

            {/* Day / Night Theme Toggle */}
            <ThemeToggle enabled={themeEnabled} />
            <AdminIcon />

            {/* Mobile Navigation Button */}
            <button
              type="button"
              className="mobile-menu-button xl:hidden"
              aria-label={
                menuOpen
                  ? "Close navigation"
                  : "Open navigation"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() =>
                setMenuOpen((previous) => !previous)
              }
            >
              {menuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>

          </div>
        </div>

        {/* =====================================
            MOBILE AND TABLET NAVIGATION
        ===================================== */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="mobile-nav xl:hidden pb-5"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {links.filter(link => resumeEnabled || link.href !== "/resume").map((link) => {
                const active = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={
                      active ? "page" : undefined
                    }
                    className={`nav-link ${
                      active ? "nav-link-active" : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

      </nav>
    </header>
  );
}
