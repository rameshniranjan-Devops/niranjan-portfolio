import { createClient } from "@vercel/global-config";
import {
  normalizeSettings,
  type FeatureSettings,
} from "@/config/features";

const KEY = "portfolio_features";

// ==========================================
// GLOBAL CONFIG CONNECTION
// ==========================================

function getConnection() {
  const connection = process.env.GLOBAL_CONFIG?.trim();

  if (!connection) {
    throw new Error("GLOBAL_CONFIG is missing");
  }

  return connection;
}

// ==========================================
// READ FEATURE SETTINGS
// ==========================================

export async function readSettings(): Promise<FeatureSettings> {
  const client = createClient(getConnection(), {
    cache: "no-store",
  });

  const value = await client.get(KEY);

  return normalizeSettings(value);
}

// ==========================================
// WRITE FEATURE SETTINGS
// ==========================================

export async function writeSettings(
  settings: FeatureSettings
) {
  const connection = getConnection();

  const token = process.env.VERCEL_API_TOKEN?.trim();
  const teamId = process.env.VERCEL_TEAM_ID?.trim();

  if (!token) {
    throw new Error("VERCEL_API_TOKEN is missing");
  }

  // Extract the store ID from the working connection URL
  const connectionUrl = new URL(connection);

  const id = connectionUrl.pathname
    .split("/")
    .filter(Boolean)[0];

  if (!id) {
    throw new Error("Invalid Global Config store ID");
  }

  // Validate manually configured ID, if present
  const configuredId = process.env.EDGE_CONFIG_ID?.trim();

  if (configuredId && configuredId !== id) {
    throw new Error(
      "EDGE_CONFIG_ID does not match GLOBAL_CONFIG"
    );
  }

  // Read existing settings to preserve other feature flags
  const client = createClient(connection, {
    cache: "no-store",
  });

  const existing = await client.get(KEY);

  const existingSettings =
    existing &&
    typeof existing === "object" &&
    !Array.isArray(existing)
      ? existing
      : {};

  const value = {
    ...existingSettings,
    ...settings,
  };

  // Updated Global Config REST API endpoint
  const url = new URL(
    `https://api.vercel.com/v1/global-config/${encodeURIComponent(id)}/items`
  );

  if (teamId) {
    url.searchParams.set("teamId", teamId);
  }

  console.info("[Global Config] Publishing feature settings");

  // Send update request
  const response = await fetch(url, {
    method: "PATCH",

    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      items: [
        {
          operation: "upsert",
          key: KEY,
          value,
        },
      ],
    }),

    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });

  // Handle API errors
  if (!response.ok) {
    const result = await response.json().catch(() => null);

    const errorCode = result?.error?.code ?? "unknown";

    console.error("[Global Config] Write failed", {
      status: response.status,
      code: errorCode,
    });

    throw new Error(
      `Global Config write failed (${response.status}) - ${errorCode}`
    );
  }

  console.info(
    "[Global Config] Feature settings published successfully"
  );
}