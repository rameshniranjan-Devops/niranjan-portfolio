import { isAdmin } from "@/lib/authorization";
import { getFeatureState } from "@/lib/feature-manager";
import { writeSettings } from "@/lib/feature-store";
import { validSettings, editableKeys } from "@/config/features";

export const dynamic = "force-dynamic";

function reply(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

// ==========================================
// GET FEATURE SETTINGS
// ==========================================

export async function GET() {
  if (!(await isAdmin())) {
    return reply({ error: "Unauthorized" }, 401);
  }

  return reply(await getFeatureState());
}

// ==========================================
// UPDATE FEATURE SETTINGS
// ==========================================

export async function PATCH(request: Request) {
  if (!(await isAdmin())) {
    return reply({ error: "Unauthorized" }, 401);
  }

  const origin = request.headers.get("origin");

  if (!origin || origin !== new URL(request.url).origin) {
    return reply({ error: "Invalid origin" }, 403);
  }

  if (process.env.PORTFOLIO_CONTROL_MODE !== "admin") {
    return reply(
      { error: "Admin control mode is disabled" },
      409
    );
  }

  if (
    !request.headers
      .get("content-type")
      ?.startsWith("application/json")
  ) {
    return reply({ error: "JSON required" }, 415);
  }

  const body: unknown = await request.json().catch(() => null);

  if (!validSettings(body)) {
    return reply({ error: "Invalid feature settings" }, 400);
  }

  try {
    const current = await getFeatureState();

    if (current.mode !== "admin") {
      return reply({ error: "Storage unavailable" }, 503);
    }

    const settings = {
      ...current.settings,
      workflowDuration: body.workflowDuration,
    };

    for (const key of editableKeys) {
      settings[key] = body[key];
    }

    // Publish all 15 editable feature flags to Upstash Redis
    await writeSettings(settings);

    console.info("[Feature Management] Settings published successfully");

    return reply({ settings });

  } catch (error) {
    console.error(
      "[Feature Management] Storage write failed:",
      error instanceof Error ? error.name : "Unknown error"
    );

    return reply(
      {
        error:
          "Storage write failed. Check Redis REST URL and write-token permissions.",
      },
      502
    );
  }
}