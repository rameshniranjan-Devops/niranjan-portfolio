export type UIVersion = "classic" | "interactive";
const uiVersion: UIVersion = process.env.PORTFOLIO_UI_VERSION === "interactive" ? "interactive" : "classic";
export const features = { uiVersion, releaseWorkflow: uiVersion === "interactive" } as const;
