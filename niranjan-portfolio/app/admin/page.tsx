import AdminDashboard from "@/components/AdminDashboard";
import { getFeatureState, defaults } from "@/lib/feature-manager";
export const dynamic = "force-dynamic";
import { auth, signOut } from "@/auth";
import { isAdmin } from "@/lib/authorization";
import { redirect } from "next/navigation";
import { ShieldCheck, LogOut } from "lucide-react";

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const session = await auth();
  const state = await getFeatureState();
  return (
    <section className="max-w-5xl mx-auto py-12">
      <div className="rounded-2xl border border-slate-700 bg-[#0a1422] p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3"><ShieldCheck size={32} className="text-cyan-400" /><div><h1 className="text-xl font-bold">Portfolio Admin Console</h1><p className="text-sm text-gray-400">Feature flag management</p></div></div>
          <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}>
            <button type="submit" className="flex items-center gap-2 rounded-lg border border-slate-600 px-4 py-2 hover:bg-slate-800"><LogOut size={16} /> Sign out</button>
          </form>
        </div>
        <div className="my-6 border-t border-slate-700" />
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5"><h2 className="font-semibold text-emerald-400">Authentication successful</h2><p className="mt-2 text-sm text-gray-300">Signed in as {session?.user?.email}</p><p className="mt-2 text-sm text-gray-300">Role: Administrator</p></div>
        <AdminDashboard initial={state.settings} mode={state.mode} fallback={defaults} />
      </div>
    </section>
  );
}
