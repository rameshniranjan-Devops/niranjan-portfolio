import { workflows } from "@/config/workflows";
import type { FeatureSettings } from "@/config/features";
import WorkflowEngine from "@/components/WorkflowEngine";
export default function WorkflowSection({ settings }: { settings: FeatureSettings }) {
 const enabled = workflows.filter(w => settings[w.key]);
 if (!enabled.length) return null;
 return <section className="mt-16 p5-section" aria-label="Interactive DevOps workflows"><h2 className="section-title text-center">Interactive DevOps Workflows</h2><div className="section-underline"/><div className="p5-stack">{enabled.map(w=><WorkflowEngine key={w.key} workflow={w} duration={settings.workflowDuration}/>)}</div></section>;
}
