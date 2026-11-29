import { Redis } from "@upstash/redis";
import { defaultSettings, normalizeSettings, type FeatureSettings } from "@/config/features";

const KEY = "portfolio_features";

function getRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) throw new Error("Redis credentials are missing");
  return new Redis({ url, token, cache: "no-store" });
}

export async function readSettings(): Promise<FeatureSettings> {
  const redis = getRedis();
  const value = await redis.get<unknown>(KEY);
  // A new database starts with existing application defaults.
  return value === null ? { ...defaultSettings } : normalizeSettings(value);
}

export async function writeSettings(settings: FeatureSettings): Promise<void> {
  const redis = getRedis();
  const existing = await redis.get<unknown>(KEY);
  if (existing !== null) normalizeSettings(existing);
  const previous = existing && typeof existing === "object" && !Array.isArray(existing)
    ? existing : {};
  const result = await redis.set(KEY, { ...previous, ...normalizeSettings(settings) });
  if (result !== "OK") throw new Error("Redis did not acknowledge the write");
}
