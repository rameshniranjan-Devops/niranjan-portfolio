import "server-only";
import { auth } from "@/auth";

export async function isAdmin(): Promise<boolean> {
  const session = await auth();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  return Boolean(email && session?.user?.email?.toLowerCase() === email);
}
