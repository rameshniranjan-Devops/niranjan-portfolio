import { signIn } from "@/auth";
import { isAdmin } from "@/lib/authorization";
import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { FaGoogle } from "react-icons/fa";

export default async function AdminLogin({ searchParams }: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdmin()) redirect("/admin");
  const { error } = await searchParams;
  return (
    <section className="min-h-[70vh] flex items-center justify-center py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-[#0a1422] p-8 text-white shadow-2xl">
        <div className="flex justify-center mb-6"><div className="rounded-2xl bg-cyan-500/10 p-4"><ShieldCheck size={42} className="text-cyan-400" /></div></div>
        <h1 className="text-2xl font-bold text-center">Portfolio Admin Console</h1>
        <p className="text-gray-400 text-center mt-3">Secure administrator authentication</p>
        {error && <div role="alert" className="mt-6 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">Access denied or authentication failed. Please use your authorized Google account.</div>}
        <form className="mt-8" action={async () => {
          "use server";
          await signIn("google", { redirectTo: "/admin" });
        }}>
          <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-5 py-4 font-semibold text-slate-900 hover:bg-gray-100"><FaGoogle size={20} /> Continue with Google</button>
        </form>
        <p className="mt-6 text-center text-xs text-gray-400">Restricted to authorized administrators.</p>
      </div>
    </section>
  );
}
