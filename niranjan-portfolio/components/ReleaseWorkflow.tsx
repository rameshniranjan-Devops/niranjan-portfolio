"use client";

import { useEffect, useState } from "react";
import { GitBranch, Play, Pause, ChevronLeft, ChevronRight, RotateCcw, Terminal, Check } from "lucide-react";

const stages = [
  { name: "Commit", title: "Git branching & code review", branch: "develop → feature/* → release/sqa", description: "Create feature branches, commit changes, review merge requests and integrate approved code.", tools: ["Git", "GitLab", "GitHub", "Jira"], logs: ["Feature branch created", "Changes committed", "Merge request approved"] },
  { name: "Build", title: "Continuous integration", branch: "release/sqa", description: "Compile application modules, run unit tests and publish versioned artifacts.", tools: ["Jenkins", "Maven", "Oracle Forms", "Artifactory"], logs: ["Source checkout successful", "Compilation completed", "Versioned artifact published"] },
  { name: "Scan", title: "DevSecOps security gates", branch: "Artifact validation", description: "Scan source code, dependencies, secrets and artifacts. Block promotion if quality or security gates fail.", tools: ["SonarQube", "Gitleaks", "Trivy", "OWASP Dependency-Check"], logs: ["Secret scan passed", "Dependency scan passed", "Quality gate passed"] },
  { name: "SQA", title: "Software quality assurance", branch: "release/sqa", description: "Deploy the validated artifact to SQA for functional, integration and regression testing.", tools: ["Jenkins", "QA", "Jira"], logs: ["SQA deployment completed", "Regression tests passed", "QA approval received"] },
  { name: "UAT", title: "User acceptance testing", branch: "release/uat", description: "Promote the same approved artifact for business validation and stakeholder sign-off.", tools: ["Jenkins", "Liquibase", "Jira"], logs: ["UAT deployment completed", "Business validation passed", "UAT sign-off received"] },
  { name: "RC", title: "Release candidate preparation", branch: "release/rc", description: "Freeze the approved release, verify artifact integrity and prepare deployment and rollback plans.", tools: ["Git Tags", "Artifactory", "Release Management"], logs: ["Release candidate frozen", "Rollback plan verified", "Production approval received"] },
  { name: "Production", title: "Production release & monitoring", branch: "main / production tag", description: "Deploy the approved artifact, perform smoke tests, monitor application health and synchronize the production baseline.", tools: ["Jenkins", "Ansible", "WebLogic", "Grafana"], logs: ["Production deployment completed", "Smoke tests passed", "Release completed successfully"] },
];
const last = stages.length - 1;

export default function ReleaseWorkflow({ duration = 6000 }: { duration?: number } = {}) {
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const stage = stages[index];

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (index === last) {
        setRunning(false);
        setCompleted(true);
      } else {
        setIndex(index + 1);
      }
    }, duration);
    return () => window.clearTimeout(timer);
  }, [running, index, duration]);

  function select(next: number) {
    setRunning(false);
    setCompleted(false);
    setIndex(Math.max(0, Math.min(last, next)));
  }
  function toggle() {
    if (running) { setRunning(false); return; }
    if (completed) { setIndex(0); setCompleted(false); }
    setRunning(true);
  }

  return (
    <div className="release-workflow glass">
      <header className="rw-header">
        <div className="rw-heading">
          <GitBranch size={30} aria-hidden="true" />
          <div><h2>Release &amp; Branching Strategy</h2><p>From source code to production</p></div>
        </div>
        <div className="rw-controls">
          <button type="button" onClick={() => select(index - 1)} disabled={index === 0}><ChevronLeft size={16}/> Previous</button>
          <button type="button" className="rw-run" onClick={toggle}>{running ? <Pause size={16}/> : <Play size={16}/>} {running ? "Pause" : completed ? "Run again" : index === 0 ? "Run release" : "Resume"}</button>
          <button type="button" onClick={() => select(index + 1)} disabled={index === last}>Next <ChevronRight size={16}/></button>
          <button type="button" onClick={() => select(0)} aria-label="Reset workflow" title="Reset workflow"><RotateCcw size={16}/></button>
        </div>
      </header>
      <div className="rw-scroll">
        <div className="rw-track">
          <div className="rw-line" aria-hidden="true"><div style={{width: `${index / last * 100}%`}} /></div>
          {stages.map((item, i) => (
            <button type="button" key={item.name} className={`rw-stage ${i === index ? "rw-active" : ""} ${i < index || completed ? "rw-done" : ""}`} aria-current={i === index ? "step" : undefined} onClick={() => select(i)}>
              <span className="rw-dot">{i < index || completed ? <Check size={15}/> : i + 1}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="rw-details" aria-live="polite">
        <div className="rw-info">
          <div className="rw-eyebrow">STAGE {index + 1} / {stages.length}</div>
          <h3>{stage.title}</h3>
          <div className="rw-branch"><GitBranch size={15}/>{stage.branch}</div>
          <p>{stage.description}</p>
          <div className="rw-tools">{stage.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
        </div>
        <div className="rw-console">
          <div className="rw-console-head"><span><Terminal size={15}/> SIMULATED PIPELINE LOG</span><span>{completed ? "COMPLETE" : running ? "RUNNING" : "READY / PAUSED"}</span></div>
          <div key={index} className="rw-log">{stage.logs.map(log => <div key={log}>✓ {log}</div>)}<div className="rw-log-end">[SUCCESS] {index === last ? "Release completed" : "Stage completed"}</div></div>
        </div>
      </div>
      <footer className="rw-footer"><span>Illustrative workflow · No live deployment</span><span>{completed ? "100% complete" : `Stage ${index + 1} of ${stages.length}`}</span></footer>
    </div>
  );
}
