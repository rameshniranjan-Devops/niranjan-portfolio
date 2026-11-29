"use client";
import { editableKeys, type FeatureKey, type FeatureSettings } from "@/config/features";
import { useState } from "react";
import { SlidersHorizontal, RotateCcw, Save } from "lucide-react";
const modules = [
  ["releaseWorkflow", "Interactive Release Workflow", "CI/CD, SQA, UAT, RC and production", true],
  ["infinityAnimation", "DevOps Infinity Animation", "Homepage animation", true],
  ["themeToggle", "Day / Night Theme", "Theme switching", true],
  ["devsecopsWorkflow", "DevSecOps Simulator", "SAST, SCA, DAST and security gates", false],
  ["dockerWorkflow", "Docker Workflow", "Images, registry and containers", false],
  ["kubernetesWorkflow", "Kubernetes Workflow", "Deployments, pods and services", false],
  ["awsWorkflow", "AWS Architecture", "Cloud infrastructure", false],
  ["terraformWorkflow", "Terraform Workflow", "Infrastructure as Code", false],
  ["ansibleWorkflow", "Ansible Automation", "Configuration management", false],
  ["gitopsWorkflow", "GitOps Workflow", "Argo CD and continuous delivery", false],
  ["monitoringWorkflow", "Monitoring & Observability", "Metrics, logs and alerts", false],
  ["mlopsWorkflow", "MLOps Workflow", "Training and model deployment", false],
  ["aiopsWorkflow", "AIOps Workflow", "Detection and remediation", false],
  ["resumeDownload", "Resume Download", "Resume access", true],
  ["contactForm", "Contact Form", "Visitor email submissions", true],
] as const;
type Flags = Record<FeatureKey, boolean>;
const canEdit = (id: FeatureKey) => editableKeys.some(key => key === id);
export default function AdminDashboard({ initial, mode, fallback }: { initial: FeatureSettings; mode: "env" | "admin" | "fallback"; fallback: FeatureSettings }) {
  const defaults = Object.fromEntries(modules.map(([id]) => [id, initial[id]])) as Flags;
  const [flags, setFlags] = useState<Flags>(defaults);
  const [saved, setSaved] = useState<Flags>(defaults);
  const [filter, setFilter] = useState("all");
  const [speed, setSpeed] = useState(initial.workflowDuration / 1000);
  const [savedSpeed, setSavedSpeed] = useState(initial.workflowDuration / 1000);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const writable = mode === "admin";
  async function publish() {
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/admin/features", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...flags, workflowDuration: speed * 1000 }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Publish failed");
      setFlags(result.settings); setSaved(result.settings); setSavedSpeed(speed); setMessage("Published to Redis. Refresh the homepage to see the changes.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Publish failed"); }
    finally { setBusy(false); }
  }
  const enabled = modules.filter(([id]) => flags[id]).length;
  const dirty = modules.some(([id]) => flags[id] !== saved[id]) || speed !== savedSpeed;
  return <section className="pac mt-6" aria-label="Feature management">
    <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="flex items-center gap-2 text-xl font-bold"><SlidersHorizontal size={22}/> Feature Management</h2><span className="pac-tag">{mode === "admin" ? "Live admin mode · Redis" : mode === "env" ? "Environment mode" : "Storage unavailable"}</span></div>
    <p className="pac-muted mt-2 text-sm">{writable ? "Publish changes to the live configuration. Only connected controls are editable." : "Publishing disabled. Check control mode and Redis configuration."}</p>
    <div className="grid grid-cols-3 gap-3 my-5">{[["Total", modules.length],["Enabled", enabled],["Disabled", modules.length-enabled]].map(([label,value]) => <div key={label} className="pac-panel p-3"><div className="text-2xl font-bold">{value}</div><div className="pac-muted text-xs">{label}</div></div>)}</div>
    <div className="flex flex-wrap gap-2 mb-4">{["all","enabled","disabled"].map(f => <button type="button" key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)} className="pac-button capitalize">{f}</button>)}</div>
    <div className="grid gap-3 sm:grid-cols-2">{modules.filter(([id])=>filter==="all" || flags[id]===(filter==="enabled")).map(([id,title,description,ready])=><div key={id} className="pac-panel flex items-center justify-between gap-3 p-4"><div className="min-w-0"><h3 className="font-semibold">{title}</h3><p className="pac-muted text-xs mt-1">{description}</p>{!canEdit(id) && <p className="pac-muted text-xs mt-1">{ready ? "Existing feature — control pending" : "Planned module"}</p>}</div><button type="button" role="switch" disabled={!writable || busy || (!canEdit(id))} aria-label={title} aria-checked={flags[id]} onClick={()=>setFlags(old=>({...old,[id]:!old[id]}))} className="pac-switch"><span/></button></div>)}</div>
    <div className="pac-panel mt-5 p-4 flex flex-wrap items-center justify-between gap-3"><label htmlFor="pac-speed">Workflow stage duration</label><select id="pac-speed" className="pac-button" disabled={!writable || busy} value={speed} onChange={e=>setSpeed(Number(e.target.value))}>{[3,6,10,15].map(n=><option key={n} value={n}>{n} seconds</option>)}</select></div>
    <div className="flex flex-wrap items-center justify-between gap-3 mt-5"><button type="button" className="pac-button" disabled={!writable || busy} onClick={()=>{setFlags(old => ({...old, ...Object.fromEntries(editableKeys.map(key => [key, fallback[key]]))}));setSpeed(fallback.workflowDuration / 1000);setMessage("")}}><RotateCcw size={16}/> Reset defaults</button><button type="button" className="pac-button pac-primary" disabled={!writable || !dirty || busy} onClick={publish}><Save size={16}/> {busy ? "Publishing…" : "Publish changes"}</button></div>
    <p role="status" className="pac-muted mt-3 text-sm">{message || (dirty ? "Unpublished changes" : "No unpublished changes")}</p>
  </section>;
}
