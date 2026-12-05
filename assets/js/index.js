(function () {
  const D = window.ARCHEVAL, AE = window.AE;
  document.getElementById("arch2").href = D.arch2;

  /* ---------- hero ---------- */
  document.getElementById("leads").innerHTML = D.leads.map(l =>
    `<span class="lead ${l.serif ? "serif" : "sans"}"><img src="${l.logo}" alt=""><span style="color:${l.color}">${l.short}</span></span>`).join("");
  AE.die(document.getElementById("die"), "tasks.html");

  /* ---------- leaderboard ---------- */
  const q = new URLSearchParams(location.search);
  const state = { area: D.areas.some(x => x.id === q.get("area")) ? q.get("area") : "all", view: ["ranking", "pareto", "matrix"].includes(q.get("view")) ? q.get("view") : "ranking", sort: "win" };
  document.querySelectorAll(".views button").forEach(x => x.setAttribute("aria-pressed", x.dataset.view === state.view));
  const dag = a => a.later ? '<sup class="dag">†</sup>' : "";

  const areasEl = document.getElementById("areas");
  const chips = [{ id: "all", name: "All areas" }, ...D.areas];
  areasEl.innerHTML = chips.map(a => `<button class="chip" data-area="${a.id}" aria-pressed="${a.id === state.area}">${a.name}</button>`).join("");
  areasEl.addEventListener("click", e => {
    const b = e.target.closest("button[data-area]"); if (!b) return;
    state.area = b.dataset.area;
    areasEl.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    render();
  });
  document.querySelector(".views").addEventListener("click", e => {
    const b = e.target.closest("button[data-view]"); if (!b) return;
    state.view = b.dataset.view;
    document.querySelectorAll(".views button").forEach(x => x.setAttribute("aria-pressed", x === b));
    render();
  });

  /* Per-area numbers from the per-run outcomes. Beat-Pub counts only tasks with a published baseline,
     Beat-Improved only tasks with an improved baseline, as in Table 6. */
  function areaStats(agentId) {
    const ts = D.tasks.filter(t => t.area === state.area);
    let runs = 0, correct = 0, pubN = 0, pub = 0, impN = 0, imp = 0;
    ts.forEach(t => [...t.runs[agentId]].forEach(r => {
      runs++; if (r !== "X") correct++;
      if (t.pub) { pubN++; if (r === "I" || r === "P") pub++; }
      if (t.imp) { impN++; if (r === "I") imp++; }
    }));
    const pct = (a, b) => b ? Math.round(100 * a / b) : null;
    return { correct: pct(correct, runs), pub: pct(pub, pubN), imp: pct(imp, impN),
             counts: { correct: `${correct}/${runs}`, pub: pubN ? `${pub}/${pubN}` : null, imp: impN ? `${imp}/${impN}` : null } };
  }
  const rows = () => D.agents.map(a => state.area === "all" ? { a, s: a } : { a, s: areaStats(a.id) });

  /* ---------- ranking: the layout of Table 6 ---------- */
  const COLS = [
    { k: "correct", ci: "correctCI", g: 0, label: "Correct", hi: true },
    { k: "pub", ci: "pubCI", g: 0, label: "Beat-Pub", hi: true },
    { k: "imp", ci: "impCI", g: 0, label: "Beat-Improved", hi: true },
    { k: "win", ci: "winCI", g: 1, label: "Head-to-head win rate", hi: true, bar: true },
    { k: "hours", ci: "hoursCI", g: 2, label: "Hours", hi: false, f: v => v.toFixed(1), fci: v => v.toFixed(1) },
    { k: "inTokM", ci: "inTokCI", g: 2, label: "Input tokens (M)", hi: false, f: v => v.toFixed(1) },
    { k: "outTokK", ci: "outTokCI", g: 2, label: "Output tokens (K)", hi: false },
    { k: "usd", ci: "usdCI", g: 2, label: "USD", hi: false },
  ];
  const GROUPS = ["Against the task’s baselines (%)", "Against other agents (%)", "Cost per run"];
  function ranking() {
    const all = state.area === "all";
    const cols = all ? COLS : COLS.slice(0, 3);
    const r0 = rows()[0].s;
    const key = all ? state.sort : (["correct", "pub", "imp"].includes(state.sort) && r0[state.sort] != null ? state.sort
      : ["imp", "pub", "correct"].find(k => r0[k] != null));
    const col = COLS.find(c => c.k === key);
    const val = s => s[key] == null ? (col.hi ? -1 : 1e9) : s[key];
    const rs = rows().sort((x, y) => (col.hi ? val(y.s) - val(x.s) : val(x.s) - val(y.s)) || (y.a.win - x.a.win));
    const best = {};
    cols.forEach(c => { const vs = rs.map(r => r.s[c.k]).filter(v => v != null); best[c.k] = c.hi ? Math.max(...vs) : Math.min(...vs); });
    const span = g => cols.filter(c => c.g === g).length;
    let h = `<table class="rank t6"><thead><tr class="grp"><th colspan="2"></th>${[0, 1, 2].filter(g => span(g)).map(g => `<th colspan="${span(g)}" class="g">${GROUPS[g]}</th>`).join("")}</tr>`;
    h += `<tr><th>#</th><th>Agent</th>${cols.map(c => `<th class="c${c.g ? " g" + c.g : ""}${c.k === key ? " on" : ""}"${c.k === key ? ' aria-sort="' + (c.hi ? "descending" : "ascending") + '"' : ""}><button data-sort="${c.k}">${c.label}${c.k === key ? (c.hi ? " ↓" : " ↑") : ""}</button></th>`).join("")}</tr></thead><tbody>`;
    rs.forEach(({ a, s }, i) => {
      h += `<tr><td class="rk">${i + 1}</td><td class="ag">${a.model}${dag(a)}<span class="h">${a.harness}</span></td>`;
      cols.forEach(c => {
        const v = s[c.k];
        if (v == null) { h += `<td class="c${c.g ? " g" + c.g : ""}"><span class="pm">n/a</span></td>`; return; }
        const txt = c.f ? c.f(v) : v;
        const isBest = v === best[c.k];
        const sub = all ? `<span class="pm">±${c.fci ? c.fci(a[c.ci]) : a[c.ci]}</span>` : `<span class="pm">${s.counts[c.k]}</span>`;
        const barH = c.bar ? `<div class="wbar"><span class="f" style="width:${v}%"></span><span class="ci" style="left:${Math.max(0, v - a.winCI)}%;width:${Math.min(100, v + a.winCI) - Math.max(0, v - a.winCI)}%"></span></div>` : "";
        h += `<td class="c${c.g ? " g" + c.g : ""}"><div class="vc">${barH}<span>${isBest ? `<b>${txt}</b>` : txt} ${sub}</span></div></td>`;
      });
      h += "</tr>";
    });
    return h + "</tbody></table>";
  }

  /* ---------- cost ---------- */
  function pareto() {
    return `<div class="pareto-wrap"><svg id="pareto" role="img" aria-label="Head-to-head win rate against USD per run"></svg>
      <div><p>Each point is one agent: its mean cost per run in USD against its head-to-head win rate over all fifteen tasks. The dashed line joins the agents for which no other agent is both cheaper and better.</p>
      <p>Higher cost per run does not mean better results. Gemini 4 Neon has the highest win rate at about four fifths of the cost of Opus 5.5, and Gemini 4 Carbon costs the most and ranks third. GPT-6.1 Sol lies on the line mainly because its tokens cost less.</p></div></div>`;
  }
  function drawPareto() {
    const svg = document.getElementById("pareto"); if (!svg) return;
    const W = Math.max(300, Math.round(svg.getBoundingClientRect().width)), H = Math.round(Math.min(W * 0.66, 420));
    const small = W < 520;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.innerHTML = "";
    const m = { l: 56, r: 16, t: 16, b: 52 }, xMax = 50, yMax = 100;
    const x = v => m.l + v / xMax * (W - m.l - m.r), y = v => H - m.b - v / yMax * (H - m.t - m.b);
    const ns = "http://www.w3.org/2000/svg";
    const el = (t, at, tx) => { const n = document.createElementNS(ns, t); for (const k in at) n.setAttribute(k, at[k]); if (tx != null) n.textContent = tx; svg.appendChild(n); return n; };
    for (let v = 0; v <= 100; v += 25) { el("line", { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), stroke: v ? "#ECEFF2" : "#C9CED5" }); el("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end", "font-size": 12, fill: "#566170" }, v + "%"); }
    for (let v = 0; v <= xMax; v += 10) el("text", { x: x(v), y: H - m.b + 20, "text-anchor": "middle", "font-size": 12, fill: "#566170" }, "$" + v);
    el("text", { x: (m.l + W - m.r) / 2, y: H - 8, "text-anchor": "middle", "font-size": 12.5, fill: "#18212E" }, "USD PER RUN");
    el("text", { x: 14, y: (m.t + H - m.b) / 2, "text-anchor": "middle", "font-size": 12.5, fill: "#18212E", transform: `rotate(-90 14 ${(m.t + H - m.b) / 2})` }, "HEAD-TO-HEAD WIN RATE");
    const A = D.agents;
    const front = A.filter(a => !A.some(b => b !== a && b.usd <= a.usd && b.win >= a.win && (b.usd < a.usd || b.win > a.win))).sort((a, b) => a.usd - b.usd);
    el("polyline", { points: front.map(a => `${x(a.usd)},${y(a.win)}`).join(" "), fill: "none", stroke: "#A4561F", "stroke-width": 2, "stroke-dasharray": "6 5" });
    const lab = { neon: [-11, 5, "end"], opus: [11, 5, "start"], carbon: [-11, 5, "end"], gpt: [11, 5, "start"], argon: [11, 5, "start"], flash: [11, 5, "start"] };
    A.forEach(a => {
      el("line", { x1: x(a.usd), x2: x(a.usd), y1: y(a.win - a.winCI), y2: y(a.win + a.winCI), stroke: "#8D96A2", "stroke-width": 1.5 });
      const c = el("circle", { cx: x(a.usd), cy: y(a.win), r: 6.5, fill: front.includes(a) ? "#A4561F" : "#8D96A2", stroke: "#fff", "stroke-width": 2, tabindex: 0 });
      AE.tipOn(c, `${a.model} (${a.harness}): ${a.win}% ±${a.winCI} win rate, $${a.usd} per run`);
      const [dx, dy, an] = lab[a.id] || [11, 5, "start"];
      el("text", { x: x(a.usd) + dx, y: y(a.win) + dy, "text-anchor": an, "font-size": 12.5, fill: "#18212E" }, small ? a.short : a.model);
    });
  }

  /* ---------- every run ---------- */
  function matrix() {
    const ts = D.tasks.filter(t => state.area === "all" || t.area === state.area);
    const ag = [...D.agents].sort((a, b) => b.win - a.win);
    let h = `<table class="matrix"><thead><tr><th class="agent">Model / Harness</th>${ts.map(t => `<th class="task"><div><a href="tasks.html#${t.id}">${t.name}</a></div></th>`).join("")}</tr></thead><tbody>`;
    ag.forEach(a => {
      h += `<tr><td class="agent">${a.model}${dag(a)}<span class="h">${a.harness}</span></td>`;
      ts.forEach(t => {
        h += `<td class="cell"><div class="runs">${[...t.runs[a.id]].map((r, i) =>
          `<span class="run ${r}" tabindex="0" data-tip="${a.model} on ${t.name}, run ${i + 1}: ${AE.runLabel[r]}"></span>`).join("")}</div></td>`;
      });
      h += "</tr>";
    });
    return h + "</tbody></table>";
  }

  /* ---------- render ---------- */
  const board = document.getElementById("board"), foot = document.getElementById("foot"), title = document.getElementById("board-title");
  const later = "† Ran later than the other four agents, on a newer release of Antigravity; its USD uses third-party list prices.";
  const laterBoth = "Gemini 4 Neon and Gemini 4 Carbon ran later than the other four agents, on a newer release of Antigravity; their USD uses third-party list prices.";
  function render() {
    const inArea = D.tasks.filter(t => state.area === "all" || t.area === state.area);
    const where = state.area === "all" ? "" : ` / ${AE.areaName(state.area)}`;
    title.innerHTML = `<b>ArchEval ${D.version}</b> ${{ ranking: "leaderboard", pareto: "cost per run", matrix: "every run" }[state.view]}${where} / <a href="tasks.html">${inArea.length} task${inArea.length > 1 ? "s" : ""}</a>`;
    if (state.view === "ranking") {
      board.innerHTML = ranking();
      foot.innerHTML = state.area === "all"
        ? `Correct, Beat-Pub and Beat-Improved compare each run with the task’s fixed baselines: the share of runs that are correct, that also beat the strongest published baseline (13 tasks), and that beat every baseline, including the improved one (12 tasks). The head-to-head win rate compares agents with each other: the chance that a run of an agent beats a run of another agent on the same task, averaged over the fifteen tasks and the other five agents. Differences under 1% count as ties, worth half a win, so the rate changes when agents are added. Costs are means per run. \u00b1 is the half-width of the 95% interval when each task’s runs are resampled. Bold marks the best value in each column; select a column to sort by it.<br>${later}`
        : `Runs on the tasks in this area. Beat-Pub counts only tasks with a published baseline and Beat-Improved only tasks with an improved one. The head-to-head win rate and the costs are reported for the full benchmark only.`;
      board.querySelectorAll("button[data-sort]").forEach(b => b.addEventListener("click", () => { state.sort = b.dataset.sort; render(); }));
    } else if (state.view === "pareto") {
      board.innerHTML = pareto(); drawPareto();
      foot.innerHTML = `Vertical lines show the 95% interval of the win rate. Cost and win rate are over the full benchmark, so the area filter does not change this view.<br>${laterBoth}`;
    } else {
      board.innerHTML = matrix();
      foot.innerHTML = ["I", "P", "N", "C", "X"].map(r => `<span class="key"><span class="run ${r}"></span>${AE.runLabel[r]}</span>`).join("")
        + `<br>Each square is one run. Tasks go from most to fewest baselines beaten per run; the last three have no improved baseline. Select a task name to see its baselines.<br>${later}`;
    }
    board.querySelectorAll("[data-tip]").forEach(e => AE.tipOn(e, e.dataset.tip));
  }
  render();
  let rz; window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(drawPareto, 150); });
})();
