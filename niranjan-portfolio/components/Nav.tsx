
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Experience", href: "/experience" },
  { name: "Projects", href: "/projects" },
  { name: "Certifications", href: "/certifications" },
  { name: "Resume", href: "/resume" },
  { name: "Contact", href: "/contact" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="flex flex-wrap items-center gap-2"
    >
      {navLinks.map((item) => {
        const isActive =
          pathname === item.href ||
          (item.href !== "/" &&
            pathname.startsWith(`${item.href}/`));

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`
              group relative inline-flex items-center
              justify-center overflow-hidden
              rounded-xl px-4 py-2
              text-sm font-semibold
              transition-all duration-300 ease-out

              hover:-translate-y-0.5
              hover:scale-105
              hover:bg-cyan-400/15
              hover:text-cyan-300
              hover:ring-1
              hover:ring-cyan-400/60
              hover:shadow-[0_0_25px_rgba(34,211,238,0.35)]

              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-cyan-400

              motion-reduce:transform-none
              motion-reduce:transition-none

              ${
                isActive
                  ? "bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/50"
                  : "text-slate-200"
              }
            `}
          >
            <span className="relative z-10">
              {item.name}
            </span>

            <span
              aria-hidden="true"
              className={`
                pointer-events-none absolute
                bottom-0 left-1/2 h-[2px]
                -translate-x-1/2
                rounded-full bg-cyan-400
                shadow-[0_0_12px_rgba(34,211,238,0.8)]
                transition-all duration-300

                ${
                  isActive
                    ? "w-3/4"
                    : "w-0 group-hover:w-3/4"
                }
              `}
            />
          </Link>
        );
      })}
    </nav>
  );
}
