
import "./globals.css";
import Nav from "@/components/Nav";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Niranjan Ramesh | DevOps & DevSecOps Engineer",
  description:
    "Portfolio showcasing DevOps, DevSecOps, CI/CD, Oracle migrations and release engineering.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Restore saved Dark / Night theme before page renders */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var savedTheme = localStorage.getItem("portfolio-theme");

                  document.documentElement.dataset.theme =
                    savedTheme === "night" ? "night" : "dark";
                } catch (error) {
                  document.documentElement.dataset.theme = "dark";
                }
              })();
            `,
          }}
        />
      </head>

      <body>
        {/* Existing navigation with theme switcher */}
        <Nav />

        {/* Existing page content */}
        <main className="max-w-7xl mx-auto px-5">
          {children}
        </main>

        {/* Existing footer */}
        <footer className="text-center text-sm text-slate-400 border-t border-slate-700/50 py-7 mt-16">
          © {new Date().getFullYear()} Niranjan Ramesh
          {" · "}
          Built with Next.js, TypeScript and Tailwind CSS
        </footer>
      </body>
    </html>
  );
}
