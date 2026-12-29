const $ = id => document.getElementById(id);

const layers = [
  ["Developer experience","what engineers touch",[["Ephemeral environments",1],["Simba DB portal",1],["Bytebase GitOps schemas"],["WrenAI text-to-SQL"],["Metabase"]]],
  ["Delivery","GitOps and CI/CD",[["ArgoCD multi-cluster",1],["Argo Rollouts canaries"],["GitHub Actions OIDC"],["ARC runner fleets",1],["Jenkins"],["syft · grype · trivy"]]],
  ["Runtime","Kubernetes and traffic",[["EKS · 50+ clusters"],["Air-gapped EKS",1],["Karpenter"],["KEDA"],["Kyverno"],["Istio"],["Kong 3-tier gateways",1],["Bifrost LLM gateway",1]]],
  ["Observability","metrics, logs, traces",[["VictoriaMetrics"],["vmalert"],["Grafana"],["Quickwit"],["Vector"],["FluentBit"],["Kubetox eBPF",1],["PagerDuty · Zenduty"]]],
  ["Data","streaming and analytics",[["Kafka / MSK"],["Debezium CDC",1],["RudderStack CDP",1],["S3 · Athena lake"],["ClickHouse"],["Airflow"]]],
  ["Foundation","AWS, IaC and security",[["Terraform modules",1],["Terragrunt"],["Atlantis"],["15+ AWS accounts"],["Multi-region DR",1],["PCI DSS controls"],["JumpServer PAM"],["AWS WAF"],["QRadar SIEM"]]]
];
$("layers").innerHTML = layers.map(([n,s,c],i)=>
  (i?'<div class="arrow"></div>':'')+
  `<div class="layer"><div><h3>${n}</h3><small>${s}</small></div><div class="chips">${c.map(([t,h])=>`<span class="chip${h?' hot':''}">${t}</span>`).join('')}</div></div>`).join('');

$("fleet").innerHTML = Array.from({length:50},(_,i)=>`<i class="${[3,8,12,17,21,26,30,34,39,43,46,49].includes(i)?'ag':''}"></i>`).join('');

const map = `<svg class="map" viewBox="0 0 520 130" role="img" aria-label="Service map: gateway, payments and ledger services connected through Kafka">
<g font-family="IBM Plex Mono, monospace" font-size="12">
${[[20,50,"kong-gw"],[160,14,"payments"],[160,86,"accounts"],[300,50,"kafka"],[420,14,"ledger"],[420,86,"clickhouse"]].map(([x,y,t])=>`<rect x="${x}" y="${y}" width="96" height="30" rx="8" fill="var(--panel)" stroke="var(--line)"/><text x="${x+48}" y="${y+19}" text-anchor="middle" fill="var(--ink)">${t}</text>`).join('')}
</g>
<g stroke="var(--limeInk)" stroke-width="1.5" fill="none" stroke-dasharray="4 4">
<path d="M116 65 C140 65 140 29 160 29"/><path d="M116 65 C140 65 140 101 160 101"/><path d="M256 29 C280 29 280 65 300 65"/><path d="M256 101 C280 101 280 65 300 65"/><path d="M396 65 C410 65 405 29 420 29"/><path d="M396 65 C410 65 405 101 420 101"/>
</g></svg>`;

const projects = [
  ["Kubetox","eBPF · Go","An eBPF-based L7 traffic capturer and live Kubernetes service map, a Kubeshark alternative, trialled on the staging EKS cluster for payload visualisation.",["Go","cilium/ebpf CO-RE","ClickHouse","Helm"],1,map],
  ["Simba","Go · React","An internal DB migration and access-governance portal with maker-checker approvals and an audit trail, integrated with Bytebase and GitOps schema repos.",["Go","React","Bytebase"]],
  ["Ephemeral environments","Internal developer platform","Disposable full stacks in minutes for every engineer, routed by header through Kong and cleaned up automatically on TTL.",["ArgoCD ApplicationSet","Kong","Go/React"]],
  ["Self-hosted CDP","Replaced Mixpanel","RudderStack on EKS routing mobile and backend events to an S3/Athena data lake, with full data ownership and no per-event pricing.",["RudderStack","EKS","S3","Athena"]],
  ["CDC data lake","Streaming","Debezium change data capture into MSK and on to S3/Athena, with Metabase and WrenAI text-to-SQL analytics on top.",["Debezium","MSK","Athena","Metabase"]],
  ["LLM gateway","AI platform","Bifrost on EKS fronting Amazon Bedrock through Pod Identity, with virtual keys, budgets and rate limits per team.",["Bifrost","Bedrock","Pod Identity"]]
];
$("bento").innerHTML = projects.map(([t,k,d,s,w,x])=>
  `<article class="${w?'wide':''}"><span class="tag"><span>${k}</span></span><h3>${t}</h3>${x||''}<p>${d}</p><div class="stack">${s.map(v=>`<span>${v}</span>`).join('')}</div></article>`).join('');

const beyond = [
  ["Greenink.pro · Mentor","Jul 2021 – Sep 2024","Mentored college students in batches of 21 through hands-on SRE/DevOps training, built learning modules and gave career guidance; supported consulting on strategy and implementation.","https://greenink.pro/"],
  ["Bluelearn · Mentor","Feb – Jun 2024","Mentored professionals with 10+ years of experience in Kubernetes, Docker, AWS and container orchestration; worked with the co-founders on community engagement."],
  ["Nammamess.in · Co-founder","Sep – Dec 2023","Built a healthy food delivery startup from the ground up and received investor feedback from Zerodha."],
  ["ACM, VJEC · Developer","Aug 2018 – Jul 2022","Built Sync VJ, a Play Store app used by all 60+ staff, and the VJSOFT website (10,000+ users, data on 300,000+ people), plus ACM and ACM-W sites."],
  ["B.Tech, Computer Science","2018 – 2022","Vimal Jyothi Engineering College, Kannur, Kerala · CGPA 8.3","https://vjec.ac.in/"]
];
$("beyond").innerHTML = beyond.map(([a,b,c,u])=>`<div><b>${u?`<a class="co" href="${u}" target="_blank" rel="noopener">${a}</a>`:a}</b><span class="tag">${b}</span><p>${c}</p></div>`).join('');

const skills = [
  ["AWS","EKS, EC2, VPC, S3, RDS, Aurora, Lambda, IAM, Route53, ELB, ElastiCache, CloudWatch, Kinesis, OpenSearch, Redshift, Glue, Athena, MSK, WAF"],
  ["Containers","Kubernetes, Docker, Helm, Kustomize, Karpenter, KEDA, Istio, Kong"],
  ["IaC and GitOps","Terraform, Terragrunt, Atlantis, ArgoCD, Argo Rollouts"],
  ["CI/CD","GitHub Actions, Jenkins, ARC self-hosted runners"],
  ["Observability","Prometheus, VictoriaMetrics, vmalert, Grafana, Loki, Quickwit, Vector, FluentBit, Datadog, New Relic, eBPF"],
  ["Data","Kafka, Debezium CDC, Airflow, ClickHouse, PostgreSQL, Redis, RudderStack, Metabase"],
  ["Security","JumpServer PAM, IBM QRadar SIEM, AWS WAF, CIS Benchmarks, PCI DSS aligned controls, syft, grype, trivy"],
  ["FinOps","OpenCost, Kubecost, KRR, AWS Cost Explorer"],
  ["Incidents","On-call, incident response, postmortems, PagerDuty, Zenduty"],
  ["Languages","Python, Go, SQL · Linux"]
];
$("skills").innerHTML = skills.map(([a,b])=>`<div><b>${a}</b><p>${b}</p></div>`).join('');

document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",()=>{
  const em = b.querySelector("em");
  navigator.clipboard.writeText(b.dataset.copy).then(()=>{em.textContent="Copied"},()=>{em.textContent="Select to copy"});
  setTimeout(()=>em.textContent="Copy",1800);
}));

/* Hex map of the cluster fleet: 50 clusters, 12 air-gapped, a few pulsing */
const AG=[3,8,12,17,21,26,30,34,39,43,46,49], ON=[5,14,22,31,40,47];
const r=26, w=Math.sqrt(3)*r, cols=10;
const hexes=Array.from({length:50},(_,i)=>{
  const c=i%cols, row=Math.floor(i/cols), cx=w/2+4+c*w+(row%2?w/2:0), cy=r+4+row*r*1.5;
  const pts=Array.from({length:6},(_,k)=>{const a=Math.PI/180*(60*k-30);return (cx+(r-2)*Math.cos(a)).toFixed(1)+","+(cy+(r-2)*Math.sin(a)).toFixed(1)}).join(" ");
  const cls=[AG.includes(i)?"ag":"",ON.includes(i)?"on":""].join(" ").trim();
  return `<polygon points="${pts}" class="${cls}" style="animation-delay:${(i%7)*0.35}s"/>`;
});
if ($("hex")) $("hex").innerHTML=hexes.join("");

/* Get in touch dropdown: close on outside click, Escape, or after choosing */
const touch = $("touch");
document.addEventListener("click", e => { if (touch.open && !touch.contains(e.target)) touch.open = false; });
document.addEventListener("keydown", e => { if (e.key === "Escape" && touch.open) { touch.open = false; touch.querySelector("summary").focus(); } });
touch.querySelectorAll(".menu a").forEach(a => a.addEventListener("click", () => { touch.open = false; }));

/* GitHub activity: contributions.json is refreshed daily by a GitHub Action */
fetch("contributions.json").then(r => r.ok ? r.json() : Promise.reject(r.status)).then(data => {
  const days = data.days;
  if (!days || !days.length) return;
  const fmt = d => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const n = x => x.toLocaleString("en-US");
  // streaks
  let longest = 0, run = 0;
  days.forEach(d => { run = d.c ? run + 1 : 0; longest = Math.max(longest, run); });
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].c) current++;
    else if (i === days.length - 1) continue; // today may not have activity yet
    else break;
  }
  const best = days.reduce((a, b) => b.c > a.c ? b : a);
  const active = days.filter(d => d.c).length;
  $("act-title").textContent = n(data.total) + " contributions in the last year.";
  $("act-stats").innerHTML = [
    [n(active), "active days out of " + days.length],
    [current + (current === 1 ? " day" : " days"), "current streak"],
    [longest + " days", "longest streak"],
    [n(best.c), "busiest day, " + fmt(best.d)]
  ].map(([b, s]) => `<div><b>${b}</b><small>${s}</small></div>`).join("");
  // grid: weeks as columns, Sunday on top, like GitHub
  const first = new Date(days[0].d + "T00:00:00").getDay();
  const cells = Array.from({ length: first }, () => '<i class="pad"></i>').concat(
    days.map(d => `<i class="l${d.l | 0}" title="${d.c ? n(d.c) : "No"} contribution${d.c === 1 ? "" : "s"} on ${fmt(d.d)}"></i>`));
  $("act-grid").innerHTML = cells.join("");
  // month labels over the week where each month starts
  const weeks = Math.ceil(cells.length / 7);
  const labels = Array(weeks).fill("");
  let lastMonth = -1;
  days.forEach((d, i) => {
    const dt = new Date(d.d + "T00:00:00"), w = Math.floor((i + first) / 7);
    if (dt.getMonth() !== lastMonth) {
      lastMonth = dt.getMonth();
      // skip a label squeezed into the very first or last column
      if (w > 0 && w < weeks - 1) labels[w] = dt.toLocaleDateString("en-GB", { month: "short" });
    }
  });
  $("act-months").innerHTML = labels.map(l => `<span>${l}</span>`).join("");
  const sc = $("act-scroll");
  requestAnimationFrame(() => { sc.scrollLeft = sc.scrollWidth; });
}).catch(() => { $("activity").hidden = true; });

// waving portrait: play only for people who haven't asked for reduced motion
{const v=document.querySelector('.portrait .wave');if(v){if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause();}else{v.play().catch(()=>{});}}}

// footer clock: current time in Bengaluru
{const t=document.getElementById('ist');if(t){const f=new Intl.DateTimeFormat('en-IN',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:'Asia/Kolkata'});const tick=()=>{t.textContent=f.format(new Date()).toUpperCase()+' IST'};tick();setInterval(tick,30000);}}
