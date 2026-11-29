import { readFile } from "node:fs/promises";
import path from "node:path";
import { getFeatureState } from "@/lib/feature-manager";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store" };
export async function GET(request: Request) {
  const { settings, mode } = await getFeatureState();
  if (mode === "fallback" || !settings.resumeDownload) return new Response("Resume unavailable", { status: 503, headers });
  try {
    const pdf = await readFile(path.join(process.cwd(), "private", "Niranjan_Ramesh_Resume.pdf"));
    const download = new URL(request.url).searchParams.get("download") === "1";
    return new Response(new Uint8Array(pdf), { headers: { ...headers, "Content-Type": "application/pdf", "Content-Disposition": `${download ? "attachment" : "inline"}; filename="Niranjan_Ramesh_Resume.pdf"`, "X-Content-Type-Options": "nosniff" } });
  } catch { return new Response("Resume file unavailable", { status: 404, headers }); }
}
