"use strict";
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {
  get(k, f) { try { const v = localStorage.getItem("nf-" + k); return v ? JSON.parse(v) : f; } catch { return f; } },
  set(k, v) { try { localStorage.setItem("nf-" + k, JSON.stringify(v)); } catch {} }
};

/* ---------- Marquee ---------- */
const domains = ["Quantum mechanics","Advanced mathematics","Artificial intelligence","Neuroscience","Semiconductor physics","Astrophysics","Cryptography","Molecular biology","Software engineering","Information theory"];
const mHTML = domains.map(d => `<span>${d} <em>✦</em></span>`).join("");
$("#marqueeTrack").innerHTML = mHTML + mHTML;

/* ---------- Principles ---------- */
const principles = [
  ["01","Understanding precedes memorization","Memorization without understanding is fragile. Know what a concept represents, why it exists, what problem it solves, how it behaves — and where it applies.","p-cyan"],
  ["02","Difficulty ≠ inability","Hard subjects usually demand new mental representations. Don’t conclude “I’m not smart” — find the missing prerequisite, representation or reasoning skill.","p-coral"],
  ["03","Learning requires participation","Re-reading is not learning. Retrieve, explain, predict, solve, catch your own mistakes, and apply knowledge somewhere unfamiliar.","p-violet"],
  ["04","Knowledge becomes interconnected","No thousands of disconnected facts. Complex numbers illuminate electrical engineering, signals, Fourier analysis and quantum mechanics. Hunt for such links.","p-emerald"],
  ["05","Learning to learn is trainable","Recognise how you learn, spot weaknesses, change strategy, and grow more independent over time. Metacognition is a skill — practise it.","p-amber"]
];
$("#principlesGrid").innerHTML = principles.map(([n,t,b,c]) =>
  `<article class="principle ${c} reveal"><div class="num">${n}</div><h3>${t}</h3><p>${b}</p></article>`).join("");

/* ---------- Brain cards ---------- */
const brainCards = [
  ["🧠","bc-violet","Neuroplasticity","Experience rewires circuits: synaptic strengthening (LTP) and weakening (LTD), dendritic remodelling, adult plasticity. Repetition helps only with attention, feedback and the right difficulty."],
  ["🫧","bc-cyan","Memory: encoding → consolidation → retrieval","Sensory, working and long-term memory (episodic, semantic, procedural) interact. The hippocampus helps form memories; retrieval itself strengthens them. Forgetting and interference are normal — plan for them."],
  ["🎯","bc-coral","Attention & cognitive load","Selective and sustained attention are limited. Constant switching between feeds and textbooks fragments focus. Design for one thing at a time."],
  ["🌙","bc-indigo","Sleep consolidates learning","REM and slow-wave sleep support consolidation and circadian rhythm. Sacrificing sleep to “study longer” undermines the very process you’re trying to feed."],
  ["🏃","bc-emerald","Exercise & the brain","Cardiovascular exercise supports cerebral blood flow, stress regulation, sleep — and cognition. BDNF research is promising; established findings vs. emerging ones matter."],
  ["✨","bc-amber","Glial cells: the support crew","Astrocytes support synapses metabolically; oligodendrocytes make myelin that speeds conduction; microglia prune. Support them with sleep, movement and nutrition — not miracle supplements."]
];
$("#brainCards").innerHTML = brainCards.map(([i,c,t,b]) =>
  `<article class="brain-card ${c} reveal"><span class="icon">${i}</span><h3>${t}</h3><p>${b}</p></article>`).join("");

/* ---------- Neural canvases ---------- */
function heroCanvas() {
  const cv = $("#neuralCanvas"); if (!cv) return;
  const ctx = cv.getContext("2d"); let W, H, nodes = [], t = 0, raf;
  const resize = () => {
    W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight;
    const n = Math.min(70, Math.floor(W * H / 26000));
    nodes = Array.from({length: n}, () => ({x: Math.random()*W, y: Math.random()*H, vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35, r:1+Math.random()*2.2}));
  };
  const draw = () => {
    ctx.clearRect(0,0,W,H); t += .012;
    for (const a of nodes) for (const b of nodes) {
      const dx=a.x-b.x, dy=a.y-b.y, d=Math.hypot(dx,dy);
      if (d < 150) { ctx.strokeStyle = `rgba(91,61,240,${(1-d/150)*.28})`; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); }
    }
    for (const p of nodes) {
      p.x += p.vx; p.y += p.vy;
      if (p.x<0||p.x>W) p.vx*=-1; if (p.y<0||p.y>H) p.vy*=-1;
      const pulse = .6 + .4*Math.sin(t*8 + p.x*.02);
      ctx.fillStyle = `rgba(43,27,105,${.35*pulse+.25})`; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7); ctx.fill();
    }
    if (!reduced) raf = requestAnimationFrame(draw);
  };
  resize(); draw(); addEventListener("resize", () => { cancelAnimationFrame(raf); resize(); draw(); });
}

function brainCanvas() {
  const cv = $("#brainCanvas"); const ctx = cv.getContext("2d");
  const layers = [[60,110,160,210,260,310,360],[150,210,270,330],[250,310,370],[330,390]];
  const cols = [90, 320, 520];
  const nodes = [];
  layers[0].forEach((y,i)=>nodes.push({x:cols[0],y:y,l:0}));
  layers[1].forEach((y,i)=>nodes.push({x:cols[1]-110,y:y,l:1}));
  layers[2].forEach((y)=>nodes.push({x:cols[1]+60,y:y,l:2}));
  layers[3].forEach((y)=>nodes.push({x:cols[2],y:y,l:3}));
  let strength = .12, pulses = [], flash = 0;
  const linkBoost = () => strength;
  function draw() {
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.strokeStyle = "rgba(255,255,255,.16)"; ctx.lineWidth = 1.4;
    for (const a of nodes) for (const b of nodes) {
      if (b.l === a.l+1 && Math.abs(a.y-b.y) < 170) {
        const hot = (a.l===0 && b.l===1) || (a.l===1 && b.l===2);
        ctx.strokeStyle = hot ? `rgba(0,194,209,${.15+linkBoost()*.7})` : "rgba(255,255,255,.18)";
        ctx.lineWidth = hot ? 1 + linkBoost()*3.2 : 1.4;
        ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
      }
    }
    for (const p of pulses) {
      ctx.fillStyle = "#ff8a76"; ctx.beginPath(); ctx.arc(p.x,p.y,5,0,7); ctx.fill();
      p.x += p.speed; p.life--;
      if (p.life<=0 || p.x>cv.width) pulses.splice(pulses.indexOf(p),1);
    }
    for (const n of nodes) {
      const glow = flash>0 && n.l<=2;
      ctx.fillStyle = glow ? "#00c2d1" : "#fff";
      ctx.beginPath(); ctx.arc(n.x,n.y,11,0,7); ctx.fill();
      ctx.fillStyle = "#2b1b69"; ctx.beginPath(); ctx.arc(n.x,n.y,4,0,7); ctx.fill();
    }
    if (flash>0) flash--;
    if (!reduced) requestAnimationFrame(draw);
  }
  draw();
  $("#fireBtn").addEventListener("click", () => {
    pulses.push({x:60,y:210,speed:9,life:60},{x:90,y:160,speed:9,life:60},{x:210,y:240,speed:9,life:45});
    flash = 22;
    strength = Math.min(1, strength + .16);
    $("#strengthVal").textContent = Math.round(strength*100)+"%";
    $("#strengthBar").style.width = (strength*100)+"%";
    $("#strengthMeter").setAttribute("aria-valuenow", Math.round(strength*100));
  });
  $("#resetBrainBtn").addEventListener("click", () => {
    strength = .12; pulses = [];
    $("#strengthVal").textContent = "12%"; $("#strengthBar").style.width = "12%";
    $("#strengthMeter").setAttribute("aria-valuenow","12");
  });
}
heroCanvas(); brainCanvas();

/* ---------- Reading protocol ---------- */
const protocol = [
  ["Stage A","Preview — orient before you read","Skim like a cartographer first. You’re building the map, not walking every road.",["Examine the chapter title & section headings","Look at diagrams and figures before the text","Identify learning objectives","Inspect the equations — note unfamiliar notation","List terminology you don’t yet own"]],
  ["Stage B","Build questions","Turn headings into questions. Reading with questions in mind doubles attention.",["e.g. Heading: “Fourier Transform”","What is it? Why was it developed? What problem does it solve?","What does it transform? What’s the intuition?","Where is it used in engineering?"]],
  ["Stage C","Read for meaning — small sections","Work in small conceptual units. Stop after each and explain it without looking — before moving on.",["Read a little, pause, paraphrase","If you can’t paraphrase it, you haven’t read it yet","Slow down exactly where difficulty spikes"]],
  ["Stage D","Identify confusion","Keep a confusion log. Name the gap precisely — it’s usually a missing prerequisite, not low intelligence.",["What exactly is confusing? Which words are unfamiliar?","Which prerequisite concept is missing?","Is the notation the problem? Can it be drawn?","Can a simpler example unlock it?"]],
  ["Stage E","Retrieve","Close the book. Reconstruct the concept in your own words. Retrieval is where memory is built.",["Write or say the explanation from memory","Note what you can and cannot reconstruct","That gap list is your next study target"]],
  ["Stage F","Apply","Understanding that never leaves the page is fragile. Use it.",["Solve a problem with it","Explain a practical application","Teach it to someone (or to the Feynman lab below)"]]
];
let pIdx = 0;
const stepsEl = $("#protocolSteps");
stepsEl.innerHTML = protocol.map(([s,t],i) =>
  `<li><button role="tab" data-i="${i}" aria-selected="${i===0}"><span class="snum">${String.fromCharCode(65+i)}</span>${t.split("—")[0]}</button></li>`).join("");
function showProtocol(i) {
  pIdx = Math.max(0, Math.min(protocol.length-1, i));
  const [s,t,b,list] = protocol[pIdx];
  $("#ppStage").textContent = s; $("#ppTitle").textContent = t; $("#ppBody").textContent = b;
  $("#ppList").innerHTML = list.map(x=>`<li>${x}</li>`).join("");
  $("#ppCount").textContent = `${pIdx+1} / ${protocol.length}`;
  $$("button", stepsEl).forEach((btn,j)=>{ btn.classList.toggle("active", j===pIdx); btn.setAttribute("aria-selected", j===pIdx); });
  $("#ppPrev").disabled = pIdx===0; $("#ppNext").textContent = pIdx===protocol.length-1 ? "Back to Stage A ↺" : "Next stage →";
}
stepsEl.addEventListener("click", e => { const b = e.target.closest("button"); if (b) showProtocol(+b.dataset.i); });
$("#ppPrev").addEventListener("click", () => showProtocol(pIdx-1));
$("#ppNext").addEventListener("click", () => showProtocol(pIdx===protocol.length-1 ? 0 : pIdx+1));
showProtocol(0);

const timing = [
  ["Preview & orient", 12, "var(--cyan-bright)", "5–10 min"], ["One small conceptual section", 42, "var(--violet)", "15–25 min"],
  ["Focused learning session", 68, "var(--coral)", "25–50 min"], ["Retrieval & explanation", 22, "var(--emerald)", "5–10 min"], ["Log gaps & questions", 14, "var(--amber)", "5 min"]
];
$("#timingBars").innerHTML = timing.map(([l,w,c,m]) =>
  `<div class="tbar"><span>${l}</span><div class="track"><div class="fill" style="width:${w}%;background:${c}"></div></div><span class="mins">${m}</span></div>`).join("");

/* ---------- Retention ---------- */
const retCards = [
  ["Active recall","Retrieve from memory beats re-reviewing. Read → hide → answer → feedback → find the gaps."],
  ["Spaced repetition","Distribute reviews over expanding intervals. Timing depends on material, difficulty and your retrieval success."],
  ["Interleaved practice","Mix problem types (differentiation + integration + differential equations) instead of blocking ten of one kind. It feels harder — that’s the point."],
  ["Elaborative interrogation","Keep asking why: Why is this true? What causes it? What if conditions changed? How does it connect to known ideas?"],
  ["The Feynman Technique","Explain a concept simply, find the holes, return to the source, simplify again, then test with unfamiliar examples."],
  ["Dual coding & generation","Pair words with diagrams, maths and examples. And attempt an answer before seeing the solution — generation strengthens encoding."]
];
$("#retentionGrid").innerHTML = retCards.map(([t,b]) =>
  `<article class="ret-card reveal"><h3>${t}</h3><p>${b}</p></article>`).join("");

const spaced = [
  ["Day 1","First review — soon, while the trace is fresh. Most forgetting happens early."],
  ["Day 3","Second review — retrieve first, then check. Effortful recall strengthens the memory."],
  ["Day 7","Third review — you should need less re-reading and more reconstruction."],
  ["Day 14","Fourth review — confidence should now match actual recall, not familiarity."],
  ["Day 30","Fifth review — test with an unfamiliar problem. Transfer is the real mastery check."]
];
$("#spacedTrack").innerHTML = spaced.map(([d],i) =>
  `<button class="spaced-node${i===0?" active":""}" data-i="${i}"><strong>${d.split(" ")[1]}</strong><span>${i===0?"review 1":"review "+(i+1)}</span></button>`).join("");
$("#spacedTrack").addEventListener("click", e => {
  const b = e.target.closest(".spaced-node"); if (!b) return;
  $$(".spaced-node").forEach(x=>x.classList.toggle("active", x===b));
  $("#spacedNote").textContent = spaced[+b.dataset.i][1];
});

/* Recall lab */
const recallItems = [
  {concept:"Voltage", prompt:"From memory: what does voltage represent, and how does V = IR describe a physical relationship? (Aim to mention potential difference, current and resistance.)",
   keys:["voltage","potential","current","resistance","relationship","difference","pressure","push"], model:"Voltage is electrical potential difference — the “push” available between two points. Current is the flow it drives; resistance opposes that flow. V = IR says the push needed grows with both the flow and the opposition. Double the resistance at fixed voltage and the current halves."},
  {concept:"Fourier Transform", prompt:"From memory: why was the Fourier Transform developed, and what problem does it solve?",
   keys:["frequency","frequencies","components","signal","time","decompose","spectrum","oscillation"], model:"Time-domain signals hide their ingredients. The Fourier Transform decomposes a signal into its sinusoidal frequency components — turning “what happens over time?” into “what oscillations is it made of, and how strong is each?” That wavelength view powers audio, imaging, communications and PDEs."},
  {concept:"Neuroplasticity", prompt:"From memory: how does the brain physically change with learning, and why isn’t repetition alone enough?",
   keys:["synap","plasticity","strengthen","ltp","potentiation","attention","feedback","weakening","circuit"], model:"Repeated activation can strengthen synapses (LTP) or weaken them (LTD), remodel dendrites and reorganise networks — experience-dependent neuroplasticity. But quality matters: attention, feedback and appropriately difficult practice determine what changes, not mere repetition."}
];
let rIdx = 0; const mastered = new Set(store.get("recall-mastered", []));
function showRecall(i) {
  rIdx = i; const it = recallItems[i];
  $("#recallConcept").textContent = it.concept; $("#recallPrompt").textContent = it.prompt;
  $("#recallInput").value = ""; $("#recallFeedback").textContent = ""; $("#recallFeedback").className = "feedback";
  $$("[data-recall]").forEach((c,j)=>c.classList.toggle("active", j===i));
  updateRecallScore();
}
function updateRecallScore() { $("#recallScore").textContent = `${mastered.size} / ${recallItems.length}`; }
$("#recallCheck").addEventListener("click", () => {
  const it = recallItems[rIdx], val = $("#recallInput").value.toLowerCase();
  const hits = it.keys.filter(k => val.includes(k));
  const fb = $("#recallFeedback");
  if (val.trim().length < 20) { fb.textContent = "Too short — reconstruction needs substance. Write at least a couple of sentences from memory."; fb.className = "feedback almost"; return; }
  if (hits.length >= 3) {
    mastered.add(rIdx); store.set("recall-mastered", [...mastered]); updateRecallScore();
    fb.textContent = `Strong recall — you hit ${hits.length} key ideas (${hits.join(", ")}). Now test it: explain the same concept with a new example you've never seen.`;
    fb.className = "feedback good";
  } else {
    fb.textContent = `Partial recall (${hits.length} key ideas found). Re-read the concept, then close it and reconstruct again — the gaps you just found are your study list.`;
    fb.className = "feedback almost";
  }
});
$("#recallPeek").addEventListener("click", () => {
  const fb = $("#recallFeedback");
  fb.textContent = "Model answer: " + recallItems[rIdx].model; fb.className = "feedback almost";
});
$$("[data-recall]").forEach(c => c.addEventListener("click", () => showRecall(+c.dataset.recall)));
showRecall(0);

/* ---------- Deconstruct ---------- */
const decon = [
  ["Identify the territory","Before diving in, map the subject: what problem does it address, why does it exist, what are its fundamental components, prerequisites — and what would mastery even look like?",["Problem it solves","Core components","Prerequisites","What mastery looks like"]],
  ["Find the foundations","Every sophisticated discipline rests on principles. For digital communication: complex numbers, signals & systems, probability, Fourier analysis, sampling, modulation, noise, information theory.",["Complex numbers","Signals & systems","Probability","Fourier analysis","Information theory"]],
  ["Decompose the concept","Break a 5G-like system into parts, understand each, then rebuild the whole. A system you cannot decompose is a system you cannot debug — or learn.",["Source → coding → modulation → OFDM","Channel · noise · estimation","Equalisation → demodulation → decoding","→ information recovered"]],
  ["Multiple representations","Understand one idea five ways: words, maths, picture, physical intuition, code. Fluency is the ability to translate between them.",["Verbal","Mathematical","Visual","Physical","Computational","Real-world"]],
  ["Reconstruct independently","Close everything. Explain the complete system from scratch — gaps and all. What you can’t reconstruct is what you don’t know yet.",["Explain it unaided","Mark every gap","Return only to fill gaps"]],
  ["Transfer knowledge","Apply the same principles to an unfamiliar problem. Transfer — not recognition — is proof of understanding.",["New context, same structure","A problem you haven't seen","Teach it to someone else"]]
];
$("#deconList").innerHTML = decon.map(([t],i) =>
  `<li><button data-i="${i}" class="${i===0?"active":""}"><span class="snum">${i+1}</span>${t}</button></li>`).join("");
function showDecon(i) {
  const [t,b,chips] = decon[i];
  $("#deconStage").textContent = `Stage ${i+1} of 6`; $("#deconTitle").textContent = t; $("#deconBody").textContent = b;
  $("#deconChips").innerHTML = chips.map(c=>`<span>${c}</span>`).join("");
  $$("#deconList button").forEach((btn,j)=>btn.classList.toggle("active", j===i));
}
$("#deconList").addEventListener("click", e => { const b = e.target.closest("button"); if (b) showDecon(+b.dataset.i); });
showDecon(0);

/* ---------- Mental models ---------- */
const models = [
  ["Mathematical","Abstraction","Strip a problem to its essential structure, discarding surface detail."],
  ["Mathematical","Invariants","Find what doesn’t change while everything else does — the key that unlocks proofs and systems."],
  ["Mathematical","First principles","Derive from bedrock facts instead of memorising formulas."],
  ["Mathematical","Dimensional analysis","Check units to test an equation’s sense before trusting it."],
  ["Engineering","Feedback loops","Outputs that regulate inputs — in thermostats, biology and control systems alike."],
  ["Engineering","Trade-offs & bottlenecks","Every design sacrifices something; find the constraint that actually limits performance."],
  ["Engineering","Modularity","Split systems into parts with clean interfaces, so each part can be understood (and fixed) alone."],
  ["Engineering","Failure analysis","Ask how it breaks, not just how it works."],
  ["Scientific","Falsifiability","A claim is scientific when evidence could, in principle, prove it wrong."],
  ["Scientific","Bayesian reasoning","Update beliefs by degrees as evidence arrives — never all-or-nothing."],
  ["Scientific","Causal inference","Correlation is a clue, not a conclusion. Design to separate cause from coincidence."],
  ["Computational","Decomposition","Break problems into sub-problems until each is trivial — then compose the solutions."],
  ["Computational","Recursion","Solve a problem by solving smaller versions of itself."],
  ["Computational","Algorithmic thinking","Inputs, steps, outputs: specify the process so precisely a machine could follow it."],
  ["Philosophical","Socratic questioning","Interrogate assumptions with successive “why?” and “what do you mean by…?”"],
  ["Philosophical","Necessary vs. sufficient","Separate what a result requires from what guarantees it — the end of most sloppy arguments."]
];
const cats = ["All","Mathematical","Engineering","Scientific","Computational","Philosophical"];
$("#modelFilters").innerHTML = cats.map((c,i)=>`<button class="chip${i===0?" active":""}" data-cat="${c}" role="tab">${c}</button>`).join("");
function renderModels(cat) {
  const list = cat==="All" ? models : models.filter(m=>m[0]===cat);
  $("#modelGrid").innerHTML = list.map(([c,t,b]) =>
    `<article class="model-card"><p class="tag ${c==="Mathematical"?"t-violet":c==="Engineering"?"t-coral":c==="Scientific"?"t-cyan":c==="Computational"?"t-emerald":"t-amber"}">${c}</p><h3>${t}</h3><p>${b}</p></article>`).join("");
}
$("#modelFilters").addEventListener("click", e => {
  const b = e.target.closest("[data-cat]"); if (!b) return;
  $$("#modelFilters .chip").forEach(x=>x.classList.toggle("active", x===b));
  renderModels(b.dataset.cat);
});
renderModels("All");

/* ---------- Connections ---------- */
const connections = [
  ["Complex numbers → Electrical engineering → Quantum mechanics","The same mathematics describes rotations, AC circuits and quantum states. Learn complex exponentials once — and three fields open at once."],
  ["Information theory → Neuroscience → Communication systems","Information, uncertainty, encoding and transmission: Shannon’s framework quantifies all three."],
  ["Graph theory → Computer networks → Social networks","Nodes, edges, connectivity, bottlenecks. One vocabulary explains packets, friendships and epidemics."],
  ["Differential equations → Physics → Control systems","Anything that changes depending on its current state — falling bodies, circuits, economies — speaks this language."],
  ["Optimization → Machine learning → Engineering design","Minimise a loss under constraints: training a model and designing a wing are structurally the same problem."],
  ["Feedback loops → Biology → Control engineering","Homeostasis and thermostats share one diagram. Negative feedback stabilises; positive feedback amplifies."],
  ["Probability → Statistical mechanics → Machine learning","Distributions over possibilities let physics and ML reason about systems too large to track individually."]
];
$("#connList").innerHTML = connections.map(([t],i) =>
  `<li><button data-i="${i}" class="${i===0?"active":""}">${t}</button></li>`).join("");
function showConn(i) {
  $("#connTitle").textContent = connections[i][0]; $("#connBody").textContent = connections[i][1];
  $$("#connList button").forEach((b,j)=>b.classList.toggle("active", j===i));
}
$("#connList").addEventListener("click", e => { const b = e.target.closest("button"); if (b) showConn(+b.dataset.i); });
showConn(0);

/* ---------- Question ladder ---------- */
const ladder = [
  ["Identification","What is it?","Name the thing precisely before describing it.","“What is a Fourier Transform?”"],
  ["Description","What are its components?","Break it into parts you can study one at a time.","Inputs, kernel e^(−iωt), frequency components, inverse transform."],
  ["Mechanism","How does it work?","Trace cause → effect, step by step.","Multiply by rotating complex exponentials and integrate — projecting the signal onto each frequency."],
  ["Causality","Why does it happen?","Find the mechanism underneath the mechanism.","Oscillations are natural building blocks; projections measure how much of each ingredient is present."],
  ["Relationships","What is it connected to?","Map prerequisites and neighbours.","Fourier series, Laplace transform, sampling theorem, convolution, power spectra."],
  ["Application","Where can it be used?","Understanding shows itself in use.","Audio filtering, image compression, modulation, solving PDEs, vibration analysis."],
  ["Evaluation","What are its limitations?","Every tool has edges. Find them.","Finite windows smear frequencies; non-stationarity breaks assumptions; sampling below Nyquist aliases."],
  ["Reconstruction","Can I derive or explain it independently?","The mastery test: no textbook, your own words.","Derive the transform pair and explain leakage from first principles."],
  ["Innovation","Can I create something new with it?","Knowledge recombination: this is where original ideas live.","Design a compression scheme by adapting ideas from neuroscience’s sparse coding."]
];
$("#ladder").innerHTML = ladder.map(([t,q],i) =>
  `<button data-i="${i}" class="${i===0?"active":""}"><span class="lnum">${i+1}</span>${t} — ${q}</button>`).join("");
function showLadder(i) {
  const [t,q,b,ex] = ladder[i];
  $("#ladderTag").textContent = `Level ${i+1} · ${t}`; $("#ladderQ").textContent = q; $("#ladderBody").textContent = b;
  $("#ladderExample").textContent = ex;
  $$("#ladder button").forEach((btn,j)=>btn.classList.toggle("active", j===i));
}
$("#ladder").addEventListener("click", e => { const b = e.target.closest("button"); if (b) showLadder(+b.dataset.i); });
showLadder(0);

/* ---------- Levels ---------- */
const levels = [
  ["The Observer","You are learning to pay attention.","Understand basic learning principles · recognise unfamiliar terminology · read actively · ask questions."],
  ["The Explorer","You are learning to investigate.","Decompose concepts · build simple explanations · identify prerequisites · use active recall."],
  ["The Thinker","You are developing structured reasoning.","Build mental models · understand mathematical relationships · solve unfamiliar problems · spot connections."],
  ["The Analyst","You are learning to examine sophisticated systems.","Understand abstractions · evaluate assumptions · analyse complex systems · construct mathematical explanations."],
  ["The Synthesizer","You are connecting territories of knowledge.","Interdisciplinary reasoning · analogical thinking · knowledge transfer · creative problem-solving."],
  ["The Independent Researcher","You can investigate unfamiliar questions alone.","Read academic literature · evaluate evidence · develop hypotheses · design investigations · build & evaluate models."],
  ["The Creator","You use knowledge to make original things.","Design · experiment · innovate · build · validate · communicate original ideas."]
];
$("#levelsTrack").innerHTML = levels.map(([n],i) =>
  `<button class="level-node${i===0?" active":""}" data-i="${i}"><span class="lv">Level ${i+1}</span><span class="lname">${n}</span></button>`).join("");
function showLevel(i) {
  const [n,tag,body] = levels[i];
  $("#levelDetail").innerHTML = `<strong>Level ${i+1} — ${n}.</strong> ${tag}<br>${body}`;
  $$(".level-node").forEach((b,j)=>b.classList.toggle("active", j===i));
}
$("#levelsTrack").addEventListener("click", e => { const b = e.target.closest(".level-node"); if (b) showLevel(+b.dataset.i); });
showLevel(0);

/* ---------- 30-day journey ---------- */
const weeks = [
  ["Week 1 · Understand learning",[["Day 1","What learning actually means"],["Day 2","Understanding neuroplasticity"],["Day 3","Memory and retrieval"],["Day 4","Attention and cognitive load"],["Day 5","Active reading"],["Day 6","Active recall"],["Day 7","Reflection and assessment"]]],
  ["Week 2 · Develop techniques",[["Day 8","Spaced repetition"],["Day 9","The Feynman Technique"],["Day 10","Elaborative interrogation"],["Day 11","Interleaving"],["Day 12","Mathematical reading"],["Day 13","Deliberate practice"],["Day 14","Assessment"]]],
  ["Week 3 · Develop reasoning",[["Day 15","First-principles thinking"],["Day 16","Systems thinking"],["Day 17","Abstraction"],["Day 18","Pattern recognition"],["Day 19","Mathematical intuition"],["Day 20","Analogical reasoning"],["Day 21","Assessment"]]],
  ["Week 4 · Connect and create",[["Day 22","Interdisciplinary thinking"],["Day 23","Knowledge graphs"],["Day 24","Scientific investigation"],["Day 25","Research-paper reading"],["Day 26","Creative problem-solving"],["Day 27","Independent learning"],["Day 28","Build a practical project"],["Day 29","Explain what you learned"],["Day 30","Mastery assessment"]]]
];
let wIdx = 0; const doneWeeks = new Set(store.get("weeks-done", []));
$("#weekTabs").innerHTML = weeks.map(([t],i) => `<button class="chip${i===0?" active":""}" data-i="${i}" role="tab">${t}</button>`).join("");
function showWeek(i) {
  wIdx = i; const [t, days] = weeks[i];
  $("#weekDays").innerHTML = `<li style="grid-column:1/-1;background:#fff;border:0;padding:0"><h3 style="margin:0">${t}</h3></li>` +
    days.map(([d,x])=>`<li><strong>${d}:</strong> ${x}</li>`).join("");
  $$("#weekTabs .chip").forEach((c,j)=>c.classList.toggle("active", j===i));
  $("#weekProgress").textContent = doneWeeks.has(i) ? "✓ Week complete — well earned." : `${doneWeeks.size} of 4 weeks complete`;
  $("#markWeekBtn").textContent = doneWeeks.has(i) ? "Week complete ✓ (tap to undo)" : "Mark this week complete ✓";
}
$("#weekTabs").addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (b) showWeek(+b.dataset.i); });
$("#markWeekBtn").addEventListener("click", () => {
  doneWeeks.has(wIdx) ? doneWeeks.delete(wIdx) : doneWeeks.add(wIdx);
  store.set("weeks-done", [...doneWeeks]); showWeek(wIdx);
});
showWeek(0);

/* ---------- Thinkers ---------- */
const thinkers = [
  ["RF","Richard Feynman","#7c5cff","First-principles reasoning, physical intuition, ruthless simplification."],
  ["SR","S. Ramanujan","#ff6b57","Pattern recognition and intuition — disciplined by proof."],
  ["CS","Claude Shannon","#00a3b4","Abstraction that built information theory from an engineering question."],
  ["MC","Marie Curie","#0ea87a","Meticulous observation over decades of painstaking work."],
  ["AT","Alan Turing","#2b1b69","Formalising intuition into machines that compute."],
  ["EN","Emmy Noether","#f5a623","Seeing symmetry as the deep structure beneath equations."]
];
$("#thinkerRow").innerHTML = thinkers.map(([ini,n,c,d]) =>
  `<div class="thinker"><div class="initials" style="background:${c}">${ini}</div><h4>${n}</h4><p>${d}</p></div>`).join("");

/* ---------- Lab: session planner ---------- */
function renderPlan() {
  const mins = +$("#sessMinutes").value;
  $("#sessMinutesVal").textContent = mins;
  const subj = $("#sessSubject").value.trim() || "your concept";
  const p = [.08,.34,.17,.25,.08,.08].map(f => Math.max(2, Math.round(mins*f)));
  const labels = [["Preview","skim headings, diagrams, objectives"],["Focused understanding","work one small section at a time"],["Active recall","close it, reconstruct from memory"],["Problem-solving","apply it to something new"],["Identify gaps","log confusions for ${subj}"],["Summarise & schedule","plan the Day-1 review"]];
  $("#sessionPlan").innerHTML = labels.map(([l,d],i) =>
    `<div><span><strong>${l}</strong> — ${d.replace("${subj}", subj)}</span><strong>${p[i]} min</strong></div>`).join("") +
    `<p class="fineprint" style="margin:.4rem 0 0">Total ≈ ${p.reduce((a,b)=>a+b,0)} min for “${subj}”. Adjust freely — these proportions are a starting template, not law.</p>`;
}
$("#sessMinutes").addEventListener("input", renderPlan);
$("#sessSubject").addEventListener("input", renderPlan);
renderPlan();

/* ---------- Lab: timer ---------- */
let timerSecs = 25*60, timerTotal = 25*60, timerId = null;
function drawTimer() {
  const m = String(Math.floor(timerSecs/60)).padStart(2,"0"), s = String(timerSecs%60).padStart(2,"0");
  $("#timerDisplay").textContent = `${m}:${s}`;
  document.title = timerId ? `${m}:${s} · Neuroforge focus` : "Neuroforge — Understand Anything.";
}
$$(".timer-preset").forEach(b => b.addEventListener("click", () => {
  $$(".timer-preset").forEach(x=>x.classList.toggle("active", x===b));
  stopTimer(); timerSecs = timerTotal = +b.dataset.min*60; drawTimer();
}));
function stopTimer() { clearInterval(timerId); timerId = null; $("#timerStart").textContent = "Start"; }
$("#timerStart").addEventListener("click", () => {
  if (timerId) { stopTimer(); drawTimer(); return; }
  $("#timerStart").textContent = "Pause";
  timerId = setInterval(() => {
    timerSecs--; drawTimer();
    if (timerSecs <= 0) { stopTimer(); timerSecs = timerTotal; drawTimer(); $("#timerDisplay").textContent = "Done ✓"; }
  }, 1000);
});
$("#timerReset").addEventListener("click", () => { stopTimer(); timerSecs = timerTotal; drawTimer(); });
drawTimer();

/* ---------- Lab: Feynman ---------- */
const feynText = $("#feynmanText");
feynText.value = store.get("feynman-text", "");
const savedChecks = store.get("feynman-checks", []);
$$(".feyn-check").forEach((c,i)=>{ c.checked = !!savedChecks[i]; });
function feynCount() { $("#feynmanCount").textContent = feynText.value.trim() ? feynText.value.trim().split(/\s+/).length : 0; }
feynText.addEventListener("input", feynCount); feynCount();
$("#feynmanSave").addEventListener("click", () => {
  store.set("feynman-text", feynText.value);
  store.set("feynman-checks", $$(".feyn-check").map(c=>c.checked));
  $("#feynmanSaved").textContent = "saved ✓ (" + new Date().toLocaleTimeString() + ")";
});

/* ---------- Lab: confusion log ---------- */
let confusions = store.get("confusions", []);
function renderConfusions() {
  $("#confusionList").innerHTML = confusions.map((c,i) =>
    `<li><span>${c.replace(/</g,"&lt;")}</span><button data-i="${i}" aria-label="Remove entry">✕</button></li>`).join("");
  $("#confusionEmpty").style.display = confusions.length ? "none" : "";
}
$("#confusionAdd").addEventListener("click", () => {
  const v = $("#confusionInput").value.trim(); if (!v) return;
  confusions.unshift(v); store.set("confusions", confusions);
  $("#confusionInput").value = ""; renderConfusions(); $("#confusionInput").focus();
});
$("#confusionInput").addEventListener("keydown", e => { if (e.key === "Enter") $("#confusionAdd").click(); });
$("#confusionList").addEventListener("click", e => {
  const b = e.target.closest("[data-i]"); if (!b) return;
  confusions.splice(+b.dataset.i, 1); store.set("confusions", confusions); renderConfusions();
});
renderConfusions();

/* ---------- Challenges ---------- */
const challenges = [
  ["Understand a concept","Learn voltage. Explain it without the textbook."],
  ["Reconstruct an explanation","Understand the Fourier Transform — explain why it’s useful."],
  ["Connect disciplines","Connect graph theory with computer networking. What’s shared?"],
  ["Mathematical reconstruction","Derive a simple relationship from its underlying assumptions."],
  ["Systems decomposition","Break a mobile communication system into its components."],
  ["Teach someone else","Explain an advanced idea to a beginner — accurately."],
  ["Build something","Implement a simple simulation of a concept you learned."],
  ["Independent investigation","Pick an unfamiliar question. Investigate it with credible sources."],
  ["Interdisciplinary innovation","Find a problem two disciplines could solve together."],
  ["Mastery demonstration","Full explanation, maths, application — and honest critique."]
];
const cColors = ["var(--cyan)","var(--coral)","var(--violet)","var(--emerald)","#f5a623"];
$("#challengeGrid").innerHTML = challenges.map(([t,b],i) =>
  `<article class="challenge reveal"><div class="cnum" style="color:${cColors[i%5]}">${String(i+1).padStart(2,"0")}</div><h3>${t}</h3><p>${b}</p></article>`).join("");

/* ---------- Nav + reveal ---------- */
$("#menuBtn").addEventListener("click", () => {
  const m = $("#mobileMenu"), open = m.hidden;
  m.hidden = !open; $("#menuBtn").setAttribute("aria-expanded", open);
});
$$("#mobileMenu a").forEach(a => a.addEventListener("click", () => { $("#mobileMenu").hidden = true; }));

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold: 0, rootMargin: "0px 0px -8% 0px"});
$$(".reveal").forEach(el => io.observe(el));
