export type UIVersion = "classic" | "interactive";
export const features = {
  uiVersion: (process.env.PORTFOLIO_UI_VERSION === "interactive" ? "interactive" : "classic") as UIVersion,
  releaseWorkflow: process.env.PORTFOLIO_UI_VERSION === "interactive",
};
export const workflowKeys = ["devsecopsWorkflow", "dockerWorkflow", "kubernetesWorkflow", "awsWorkflow", "terraformWorkflow", "ansibleWorkflow", "gitopsWorkflow", "monitoringWorkflow", "mlopsWorkflow", "aiopsWorkflow"] as const;
export const editableKeys = ["releaseWorkflow", "infinityAnimation", ...workflowKeys, "themeToggle", "resumeDownload", "contactForm"] as const;
export const lockedKeys = [] as const;
export type FeatureKey = typeof editableKeys[number] | typeof lockedKeys[number];
export type FeatureSettings = Record<FeatureKey, boolean> & { workflowDuration: number };
export const defaultSettings: FeatureSettings = { releaseWorkflow: features.releaseWorkflow, infinityAnimation: true, workflowDuration: 6000, devsecopsWorkflow: false, dockerWorkflow: false, kubernetesWorkflow: false, awsWorkflow: false, terraformWorkflow: false, ansibleWorkflow: false, gitopsWorkflow: false, monitoringWorkflow: false, mlopsWorkflow: false, aiopsWorkflow: false, themeToggle: true, resumeDownload: true, contactForm: true };
export function validSettings(value: unknown): value is FeatureSettings {
 if (!value || typeof value !== "object") return false;
 const v = value as Record<string, unknown>;
 return [...editableKeys, ...lockedKeys].every(k => typeof v[k] === "boolean") && typeof v.workflowDuration === "number" && [3000,6000,10000,15000].includes(v.workflowDuration);
}
export function normalizeSettings(value: unknown): FeatureSettings {
 if (!value || typeof value !== "object") throw new Error("Missing settings");
 const v = value as Record<string, unknown>;
 if (typeof v.releaseWorkflow !== "boolean" || typeof v.infinityAnimation !== "boolean") throw new Error("Invalid base settings");
 const result = {...defaultSettings};
 for (const k of [...editableKeys, ...lockedKeys]) { if (v[k] !== undefined) { if (typeof v[k] !== "boolean") throw new Error("Invalid flag"); result[k] = v[k] as boolean; } }
 if (typeof v.workflowDuration !== "number" || ![3000,6000,10000,15000].includes(v.workflowDuration)) throw new Error("Invalid duration");
 result.workflowDuration = v.workflowDuration;
 return result;
}
