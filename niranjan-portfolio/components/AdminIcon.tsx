"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Settings } from "lucide-react";
export default function AdminIcon() {
  const pathname = usePathname();
  const [verifiedPath, setVerifiedPath] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/admin/status", { cache: "no-store", signal: controller.signal })
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (!controller.signal.aborted) setVerifiedPath(data?.admin === true ? pathname : null); })
      .catch(() => { if (!controller.signal.aborted) setVerifiedPath(null); });
    return () => controller.abort();
  }, [pathname]);
  if (verifiedPath !== pathname) return null;
  return <Link href="/admin" className="portfolio-admin-icon" aria-label="Admin console" title="Admin console"><Settings size={23} /></Link>;
}
