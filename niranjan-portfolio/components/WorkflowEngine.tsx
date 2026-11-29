"use client";
import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight, Check, Terminal } from "lucide-react";
import type { Workflow } from "@/config/workflows";
export default function WorkflowEngine({ workflow, duration }: { workflow: Workflow; duration: number }) {
 const [step,setStep] = useState(0);
 const [running,setRunning] = useState(false);
 const [started,setStarted] = useState(false);
 const last = workflow.stages.length - 1;
 useEffect(() => {
  if (!running) return;
  const timer = window.setTimeout(() => { if (step === last) setRunning(false); else setStep(step+1); }, duration);
  return () => window.clearTimeout(timer);
 }, [running,step,last,duration]);
 const stage = workflow.stages[step];
 function jump(i: number) { setRunning(false); setStarted(true); setStep(i); }
 return <article className="release-workflow p5-workflow">
 <div className="rw-header"><div className="rw-heading"><Terminal size={28}/><div><h2>{workflow.title}</h2><p>Interactive educational simulation</p></div></div>
 <div className="rw-controls"><button type="button" className="rw-run" onClick={()=>{if(running){setRunning(false);return;} if(started && step===last)setStep(0);setStarted(true);setRunning(true);}}>{running?<Pause size={16}/>:<Play size={16}/>} {running?"Pause":!started?"Run":step===last?"Run again":"Resume"}</button><button type="button" disabled={step===0} onClick={()=>jump(step-1)}><ChevronLeft size={16}/> Previous</button><button type="button" disabled={step===last} onClick={()=>jump(step+1)}>Next <ChevronRight size={16}/></button><button type="button" onClick={()=>{setRunning(false);setStarted(false);setStep(0);}}><RotateCcw size={16}/> Reset</button></div></div>
 <div className="rw-scroll"><div className="rw-track" style={{gridTemplateColumns:`repeat(${last+1}, minmax(90px, 1fr))`,minWidth:(last+1)*90}}><div className="rw-line" style={{left:`${50/(last+1)}%`,right:`${50/(last+1)}%`}}><div style={{width:`${step/last*100}%`}}/></div>{workflow.stages.map((s,i)=><button type="button" key={s.name} onClick={()=>jump(i)} aria-current={i===step?"step":undefined} className={`rw-stage ${i===step?"rw-active":i<step?"rw-done":""}`}><span className="rw-dot">{i<step?<Check size={18}/>:i+1}</span>{s.name}</button>)}</div></div>
 <div className="rw-details"><div className="rw-info"><span className="rw-eyebrow">STAGE {step+1} / {last+1}</span><h3>{stage.name}</h3><p>{stage.description}</p><div className="rw-tools"><span>{stage.tool}</span></div></div><div className="rw-console"><div className="rw-console-head">SIMULATED LOG — no real commands executed</div><div className="rw-log" aria-live="polite">{!started?<div>Ready. Select Run or a stage.</div>:workflow.stages.slice(0,step+1).map((s,i)=><div key={s.name}>{i<step?"[OK]":"[DEMO]"} {s.tool}: {s.description}</div>)}</div></div></div><div className="rw-footer"><span>{running?"Running":started?"Paused / selected stage":"Ready"}</span><span>{duration/1000}s per stage</span></div></article>;
}
