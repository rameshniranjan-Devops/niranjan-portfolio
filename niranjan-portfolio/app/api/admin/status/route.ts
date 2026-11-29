import { isAdmin } from "@/lib/authorization";
export const dynamic = "force-dynamic";
export async function GET() {
  let admin = false;
  try { admin = await isAdmin(); } catch { /* Fail closed. */ }
  return Response.json({ admin }, { headers: { "Cache-Control": "private, no-store" } });
}
