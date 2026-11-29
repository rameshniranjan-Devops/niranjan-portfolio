
import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Script from "next/script";
import { getFeatureState } from "@/lib/feature-manager";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Niranjan Ramesh | DevOps & DevSecOps Engineer",
  description:
    "Portfolio of Niranjan Ramesh — DevOps, DevSecOps, CI/CD automation, release engineering and Oracle modernization.",
};

const themeScript = (enabled: boolean) => `
(function () {
  try {
    var saved = ${enabled ? "true" : "false"} ? localStorage.getItem("portfolio-theme") : null;
    var theme = saved === "night" ? "night" : "day";
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme =
      theme === "night" ? "dark" : "light";
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "day");
  }
})();
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { settings, mode } = await getFeatureState();
  return (
    <html lang="en" data-theme="day" suppressHydrationWarning>
  <head>
    <Script
      id="portfolio-theme-init"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{ __html: themeScript(settings.themeToggle) }}
    />
  </head>

      <body className="portfolio-body min-h-screen">
        <Nav themeEnabled={settings.themeToggle} resumeEnabled={settings.resumeDownload && mode !== "fallback"} />

        <main className="max-w-7xl mx-auto px-5">
          {children}
        </main>

        <footer className="portfolio-footer mt-20 py-8 text-center text-sm">
          © {new Date().getFullYear()} Niranjan Ramesh.
          All rights reserved.
        </footer>
      </body>
    </html>
  );
}
