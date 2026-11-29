import { defaultSettings, type FeatureSettings } from "@/config/features";
import { readSettings } from "@/lib/feature-store";
export const defaults: FeatureSettings = defaultSettings;
export async function getFeatureState(): Promise<{ settings: FeatureSettings; mode: "env" | "admin" | "fallback" }> {
  if (process.env.PORTFOLIO_CONTROL_MODE !== "admin") return { settings: defaults, mode: "env" };
  try { return { settings: await readSettings(), mode: "admin" }; }
  catch { console.error("[Feature Management] Redis read failed; using environment defaults"); return { settings: defaults, mode: "fallback" }; }
}
