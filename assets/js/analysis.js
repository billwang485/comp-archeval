(function () {
  /* Analysis: findings of the paper, each with its figure drawn from the site data. */
  const D = window.ARCHEVAL, AE = window.AE;
  const ag = D.agents;

  /* 1. Per task: how many of the 18 runs reach each outcome (the 12 tasks with a human-improved baseline). */
  const order = ["I", "P", "N", "X"];
  document.getElementById("a-tasks").innerHTML = D.tasks.filter(t => t.imp).map(t => {
    const n = { I: 0, P: 0, N: 0, X: 0 };
    ag.forEach(a => [...t.runs[a.id]].forEach(r => n[r]++));
    return `<div class="st-row"><a href="tasks.html#${t.id}">${t.name}</a><div class="st-bar">${order.filter(k => n[k]).map(k =>
      `<span class="seg ${k}" style="flex:${n[k]}" tabindex="0" data-tip="${t.name}: ${n[k]} of 18 runs, ${AE.runLabel[k]}">${n[k]}</span>`).join("")}</div></div>`;
  }).join("") + `<div class="st-key">${order.map(k => `<span class="key"><span class="seg ${k}"></span>${AE.runLabel[k]}</span>`).join("")}</div>`;

  /* 2. Score grid: 0 = published baseline, 1 = human-improved baseline. */
  const fmt = v => (Math.abs(v) >= 9.95 ? v.toFixed(0) : v.toFixed(2)).replace("-", "−");
  const mix = (a, b, t) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
  const cell = (v, best) => {
    if (v == null) return `<td class="sc none" data-tip="no correct run">×</td>`;
    let bg, fg = "#0A0A0A";
    if (v >= 1) { bg = "#A51C30"; fg = "#fff"; }
    else if (v >= 0) bg = `rgb(${mix([252, 240, 242], [226, 140, 153], v).join(",")})`;
    else { bg = "#F0F0F0"; fg = "#737373"; }
    const bold = v === best;
    return `<td class="sc" style="background:${bg};color:${fg}">${bold ? `<b>${fmt(v)}</b>` : fmt(v)}</td>`;
  };
  const rows = D.tasks.filter(t => D.scores[t.id]);
  document.getElementById("a-scores").innerHTML = `<table class="grid"><thead><tr><th></th>${ag.map(a => `<th>${a.model}</th>`).join("")}</tr></thead><tbody>${rows.map(t => {
    const vs = ag.map(a => D.scores[t.id][a.id]), best = Math.max(...vs.filter(v => v != null));
    return `<tr><th><a href="tasks.html#${t.id}">${t.name}</a></th>${vs.map(v => cell(v, best)).join("")}</tr>`;
  }).join("")}</tbody></table>
  <div class="st-key"><span class="key"><span class="seg" style="background:#F0F0F0"></span>below the published baseline</span><span class="key"><span class="seg" style="background:#EDB4BD"></span>between the two baselines</span><span class="key"><span class="seg I"></span>at or above the human-improved baseline</span><span class="key">× no correct run</span></div>`;

  /* 5. Prompt study table. */
  document.getElementById("a-prompt").innerHTML = `<table class="rank plain"><thead><tr><th rowspan="2">Task</th><th rowspan="2">Agent</th><th colspan="2" class="c">Default prompt</th><th colspan="2" class="c">Design-workflow prompt</th></tr><tr><th class="c">Score</th><th class="c">Wins</th><th class="c">Score</th><th class="c">Wins</th></tr></thead><tbody>${D.promptStudy.map(r =>
    `<tr><td>${r[0]}</td><td>${r[1]}</td><td class="c">${r[2]}</td><td class="c">${r[3]} / 3</td><td class="c">${r[4]}</td><td class="c">${r[5]} / 3</td></tr>`).join("")}</tbody></table>`;

  document.querySelectorAll(".analysis [data-tip]").forEach(e => AE.tipOn(e, e.dataset.tip));
})();
