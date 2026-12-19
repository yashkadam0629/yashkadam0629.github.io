/* Portfolio project sections: five featured projects, each with a screen recording of it running.
   window.__pfInit(api) and window.__pfArt(ART). */
(function(){const st=document.createElement('style');st.textContent=`
.vwin{border:1px solid var(--line);background:var(--panel);max-width:680px;margin:8px 0 2px;white-space:normal}
.vbar{display:flex;align-items:center;gap:6px;padding:6px 10px;border-bottom:1px solid var(--line);font-size:11px;color:var(--dim)}
.vbar i{width:9px;height:9px;border-radius:50%;background:var(--faint);display:inline-block}
.vbar i:first-child{background:var(--acc)}.vbar .vurl{margin-left:8px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vbar .vlive{color:var(--ok)}
.vwin video{display:block;width:100%;height:auto;aspect-ratio:960/570;background:#000}
.vch{display:flex;flex-wrap:wrap;gap:5px;padding:8px 10px;border-top:1px solid var(--line)}
.vch button{border:1px solid var(--line);padding:2px 8px;font-size:11px;color:var(--dim);text-align:left}
.vch button.on{border-color:var(--ink);color:var(--ink)}.vch button b{font-weight:400;color:var(--faint);margin-right:5px}
.vch button.on b{color:var(--acc)}
.vnote{padding:0 10px 8px;font-size:10.5px;color:var(--dim)}
@media(max-width:640px){.vch button{font-size:12px;padding:4px 9px}}`;document.head.appendChild(st)})();
window.__pfArt=function(ART){Object.assign(ART,{
 devforge:()=>`<svg viewBox="0 0 140 70"><rect x="8" y="14" width="40" height="42" fill="none" stroke="var(--line)"/>${[22,30,38,46].map((y,i)=>`<line x1="14" y1="${y}" x2="${[40,32,42,28][i]}" y2="${y}" stroke="var(--dim)"/>`).join("")}${[[70,18],[70,52],[96,35],[122,18],[122,52]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6" fill="${i===2?"var(--acc)":"none"}" stroke="var(--ink)"/>`).join("")}<path d="M48 35H62M76 18L90 33M76 52L90 37M102 33L116 20M102 37L116 50" stroke="var(--ink)" fill="none"/><text x="104" y="68" font-size="8" fill="var(--ok)" font-family="monospace">8/8 ✓</text></svg>`,
 aiops:()=>`<svg viewBox="0 0 140 70"><polyline points="6,50 22,48 36,50 50,46 62,20 72,52 86,47 100,49 114,46 132,48" fill="none" stroke="var(--ink)" stroke-width="1.5"/><circle cx="62" cy="20" r="7" fill="none" stroke="var(--acc)"/><text x="74" y="16" font-size="8" fill="var(--acc)" font-family="monospace">P1</text><path d="M110 8 l10 4 v8 c0 6 -5 10 -10 12 c-5 -2 -10 -6 -10 -12 v-8z" fill="none" stroke="var(--ok)"/><text x="106" y="24" font-size="9" fill="var(--ok)" font-family="monospace">✓</text></svg>`,
 datasentinel:()=>`<svg viewBox="0 0 140 70">${[[10,"src"],[52,"etl"],[94,"dw"]].map(([x,t])=>`<rect x="${x}" y="24" width="32" height="20" fill="none" stroke="var(--ink)"/><text x="${x+8}" y="37" font-size="8" fill="var(--dim)" font-family="monospace">${t}</text>`).join("")}<path d="M42 34H52M84 34H94" stroke="var(--ink)"/><text x="54" y="16" font-size="8" fill="var(--acc)" font-family="monospace">-40%</text><path d="M68 46v10h-40" stroke="var(--acc)" stroke-dasharray="3 3" fill="none"/><text x="96" y="62" font-size="8" fill="var(--ok)" font-family="monospace">fixed</text></svg>`,
 aegis:()=>`<svg viewBox="0 0 140 70">${[[20,20],[20,52],[56,12],[56,58],[92,35],[124,20],[124,52]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="5" fill="${i===4?"var(--acc)":"none"}" stroke="var(--ink)"/>`).join("")}<path d="M25 20L51 13M25 52L51 57M61 14L88 32M61 56L88 38M97 35L119 22M97 35L119 50" stroke="var(--line)"/><path d="M61 14L88 32L119 22L61 14" fill="none" stroke="var(--acc)" stroke-width="1.5"/></svg>`,
 lifeos:()=>`<svg viewBox="0 0 140 70">${[30,46,22,52,38,58,44].map((h,i)=>`<rect x="${10+i*12}" y="${64-h}" width="7" height="${h}" fill="${i===5?"var(--acc)":"var(--ink)"}"/>`).join("")}<line x1="8" y1="34" x2="92" y2="34" stroke="var(--dim)" stroke-dasharray="3 3"/><circle cx="116" cy="34" r="16" fill="none" stroke="var(--line)"/><path d="M116 34V20A14 14 0 0 1 129 39z" fill="var(--ink)"/></svg>`})};
window.__pfInit=function(api){const {SECTIONS,$,esc}=api;
const GH="https://github.com/yashkadam0629/";
const ghLink=r=>`<a data-track href="${GH}${r}">${GH.replace("https://","")}${r}</a>`;
const T=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
const V={
 devforge:{url:"localhost:8000 · DevForge AI",ch:[[0,"describe the app"],[8,"agent asks questions"],[11,"agents build it"],[21,"approve sandbox"],[24,"tests + self-healing"],[39,"15/15 done"],[42,"test results"],[48,"generated code"]],
  note:"Real screen recording, run locally. No API key was available, so the model's replies come from the project's own scripted test model; the agents, sandbox, tests and bug-fix loop all ran for real."},
 aiops:{url:"localhost:8000 · AIOps Sentinel",ch:[[0,"sign in"],[3,"service health"],[9,"inject a fault"],[12,"agents investigate"],[20,"root cause"],[26,"human approves"],[30,"fix executed"],[42,"incident history"]],
  note:"Real screen recording, run locally on PostgreSQL + ChromaDB with the built-in mock LLM and synthetic telemetry."},
 datasentinel:{url:"localhost:8000 · DataSentinel AI",ch:[[0,"sign in"],[3,"overview"],[9,"inject 40% row loss"],[15,"agents at work"],[20,"root cause"],[27,"review the fix"],[32,"approve"],[36,"verified + resolved"]],
  note:"Real screen recording, run locally. The fault is a simulated scenario on a demo pipeline; detection, diagnosis, fix and verification ran for real."},
 aegis:{url:"localhost:5173 · AEGIS",ch:[[0,"overview"],[8,"alert center"],[12,"why it was flagged"],[17,"score breakdown"],[23,"network graph"],[30,"circular flows"],[38,"shared beneficiary"],[42,"model results"]],
  note:"Real screen recording, run locally on synthetic transactions (no real customer data)."},
 lifeos:{url:"localhost:5173 · LifeOS AI",ch:[[0,"landing"],[5,"dashboard"],[12,"tested insights"],[17,"day planner"],[26,"decision studio"],[32,"ask the analyst"]],
  note:"Real screen recording, run locally with the built-in synthetic demo account."}};
function player(id){const v=V[id];return`<div class="vwin" data-track>
<div class="vbar"><i></i><i></i><i></i><span class="vurl">${esc(v.url)}</span><span class="vlive">● recording</span></div>
<video id="vid-${id}" src="${id}.mp4" poster="${id}.jpg" muted loop playsinline autoplay preload="metadata" aria-label="Screen recording of ${esc(v.url)} running"></video>
<div class="vch">${v.ch.map(([t,l],i)=>`<button data-vseek="${id}|${t}" class="${i?"":"on"}"><b>${T(t)}</b>${esc(l)}</button>`).join("")}</div>
<div class="vnote">${esc(v.note)} Captions added for this page.</div></div>`}
function startVid(id){document.querySelectorAll("video[id^=vid-]").forEach(x=>{if(x.id!=="vid-"+id)x.pause()});const el=$("#vid-"+id);if(!el)return;
 el.ontimeupdate=()=>{const t=el.currentTime;let k=0;V[id].ch.forEach(([s],i)=>{if(t>=s)k=i});
  document.querySelectorAll(`[data-vseek^="${id}|"]`).forEach((b,i)=>b.classList.toggle("on",i===k))};
 const p=el.play();if(p&&p.catch)p.catch(()=>{})}
const ROW=(k,v)=>`<span class="k">${k.padEnd(12," ")}</span> ${v}`;
const readme=(name,stack,what,who,uses)=>`<div class="o"><b>${name}</b>  <span class="k">${stack}</span>
${what}
${ROW("who uses it",who)}
${ROW("real life",uses)}</div>`;
const PROJ=[
 {id:"devforge",lbl:"projects/devforge-ai",meta:()=>"— idea → tested app, by AI agents",stats:[["agents",15],["tests",156],["bugs self-fixed","1/1"]],
  run:[["cat projects/devforge-ai/README",()=>readme("DevForge AI","FastAPI · 18 agents · RAG · sandboxed execution · vanilla JS dashboard",
   "Type an app idea in plain English. A team of AI agents (project manager, architect, designers, frontend and backend developers, tester, reviewer, security, docs, deployment) plans it, writes the code, runs the tests in a sandbox, fixes its own bugs, and hands back a documented, deployable project. You answer its questions and approve anything risky.",
   "founders and small teams prototyping internal tools",
   "an admin panel or CRUD app goes from one sentence to working, tested code you can review and download")],
   ["cat results.txt",()=>`<div class="o">in the recorded run (“Build a simple task management application.”):
<span class="k">·</span> 15 / 15 agents completed, 37 files generated
<span class="k">·</span> tests found <b>1 real bug</b> → debugging agent diagnosed it → fixed → <b>8 / 8</b> tests pass, 97.9% coverage
<span class="k">·</span> 156 automated tests in the platform itself
${ghLink("Devforge_ai")}</div>`],
   ["devforge --watch",()=>player("devforge"),()=>startVid("devforge")]]},
 {id:"aiops",lbl:"projects/aiops-sentinel",meta:()=>"— self-healing IT operations",stats:[["agents",8],["fault types",10],["tests",124]],
  run:[["cat projects/aiops-sentinel/README",()=>readme("AIOps Sentinel","LangGraph · FastAPI · PostgreSQL · ChromaDB RAG · Isolation Forest",
   "Watches services like an on-call engineer. When errors spike, eight agents find the anomaly, cluster the logs, search past incidents and runbooks, rank root-cause hypotheses with evidence, and propose a fix from a fixed allow-list. Nothing changes until a person approves; then it executes, verifies and writes the incident report.",
   "SRE / DevOps teams running microservices",
   "a 2 a.m. database-pool outage gets diagnosed in seconds with the evidence attached, and the fix waits for one click")],
   ["cat results.txt",()=>`<div class="o">in the recorded run (fault: database connection pool exhaustion, agents not told):
<span class="k">·</span> diagnosed as <b>connection pool exhaustion, 97% confidence</b>, backed by metric + log evidence
<span class="k">·</span> fix <b>reset_db_pool</b> ran only after approval → incident resolved in 2 m 37 s
<span class="k">·</span> 10 fault scenarios · 124 automated tests · works without any API key
${ghLink("AIOps-Sentinel")}</div>`],
   ["aiops --watch",()=>player("aiops"),()=>startVid("aiops")]]},
 {id:"datasentinel",lbl:"projects/datasentinel-ai",meta:()=>"— data pipelines that fix themselves",stats:[["agents",9],["scenarios",8],["tests",224]],
  run:[["cat projects/datasentinel-ai/README",()=>readme("DataSentinel AI","LangGraph · FastAPI · pandas · RAG · sandboxed SQL testing",
   "Bad data rarely crashes a pipeline; it silently loses rows. DataSentinel watches every run, notices when output drops, reads the logs and the SQL, finds the root cause, writes a fix, tests it on sample data in a sandbox and shows a diff. A person approves; it backs up, applies, re-runs and only marks the incident resolved when the numbers are right.",
   "data engineering and analytics teams",
   "a JOIN that silently drops 40% of sales is caught before the dashboard reports a fake revenue crash")],
   ["cat results.txt",()=>`<div class="o">in the recorded run (sales pipeline, 5,000 rows in → 2,999 out):
<span class="k">·</span> root cause: <b>INNER JOIN drops unmatched customers</b> (85% confidence, 2,001 rows explained)
<span class="k">·</span> fix: INNER → LEFT JOIN, sandbox-tested, approved, verified by a new run
<span class="k">·</span> 8 fault scenarios · 224 automated tests · data problems are escalated, never “cleaned away”
${ghLink("datasentinel-ai")}</div>`],
   ["datasentinel --watch",()=>player("datasentinel"),()=>startVid("datasentinel")]]},
 {id:"aegis",lbl:"projects/aegis",meta:()=>"— money-laundering pattern detection",stats:[["PR-AUC","0.93 vs 0.10"],["top-1% precision","98.9%"],["detectors",7]],
  run:[["cat projects/aegis/README",()=>readme("AEGIS","graph analytics · LightGBM · SHAP · FastAPI · React + Cytoscape",
   "Laundering hides in the links between payments, not in any single payment. AEGIS builds a time-aware money-flow graph, finds cycles, pass-through chains, fan-in to shared beneficiaries and coordinated groups, combines them with ML risk scores, and gives an analyst a ranked, explained alert queue with a case workflow.",
   "bank / fintech financial-crime analysts",
   "money hopping A → B → C → A within hours is surfaced as one explained lead instead of three normal-looking payments")],
   ["cat results.txt",()=>`<div class="o">synthetic benchmark (all data simulated, results are leads not findings):
<span class="k">·</span> PR-AUC transaction-only <b>0.44</b> → + behaviour 0.74 → + graph 0.88 → all <b>0.93</b> · rules 0.10
<span class="k">·</span> reviewing the top 1%: <b>98.9%</b> precision
<span class="k">·</span> unseen scenario templates: 0.86 vs 0.36 transaction-only
${ghLink("Aegis-")}</div>`],
   ["aegis --watch",()=>player("aegis"),()=>startVid("aegis")]]},
 {id:"lifeos",lbl:"projects/lifeos-ai",meta:()=>"— evidence-based personal analytics",stats:[["detectors",7],["LLM calls",0],["tests",68]],
  run:[["cat projects/lifeos-ai/README",()=>readme("LifeOS AI","FastAPI · React · SciPy · scikit-learn · NetworkX",
   "Logs how you actually spend time against what you planned, then only tells you patterns that pass statistical tests (with sample sizes, confidence intervals and false-discovery control). Includes a day planner that fits tasks into real free time, a decision studio with robustness checks, and a plain-English analyst over your own data.",
   "students and professionals who want to plan realistically",
   "shows that tasks take 33% longer than planned, then schedules tomorrow with that buffer built in")],
   ["cat results.txt",()=>`<div class="o">in the recorded demo account (synthetic):
<span class="k">·</span> 150 of 161 tasks ran longer than planned, median <b>+33%</b> (statistically supported, CI shown)
<span class="k">·</span> planner says plainly which tasks don't fit today instead of overbooking
<span class="k">·</span> analyst answers are computed by fixed tools, so numbers are never made up
${ghLink("LifeOS-AI")}</div>`],
   ["lifeos --watch",()=>player("lifeos"),()=>startVid("lifeos")]]}];
{const iS=SECTIONS.findIndex(s=>s.id==="sentinel");SECTIONS.splice(iS,2,...PROJ);
 const iE=SECTIONS.findIndex(s=>s.id==="experience");if(iE>=0)SECTIONS.splice(iE,1);
 const st=SECTIONS.find(s=>s.id==="stack");if(st)st.run=st.run.filter(r=>!r[0].startsWith("node calendar"))}
document.addEventListener("click",e=>{const t=e.target.closest("[data-vseek]");if(!t)return;
 const[id,s]=t.dataset.vseek.split("|");const el=$("#vid-"+id);if(!el)return;el.currentTime=+s;const p=el.play();if(p&&p.catch)p.catch(()=>{})});
};
