(function () {
  const D = window.ARCHEVAL;
  function panel(id, k, ci) {
    const rs = [...D.agents].sort((x, y) => (y[k] - x[k]) || (y.win - x.win));
    document.getElementById(id).innerHTML = rs.map((a, i) => {
      const v = a[k], c = a[ci], lo = Math.max(0, v - c), hi = Math.min(100, v + c);
      return `<div class="bar-row${i === 0 ? " first" : ""}">
        <span class="rk">${i + 1}</span>
        <span class="nm">${a.model}<span class="h">${a.harness}</span></span>
        <span class="val"><b>${v}%</b> <span class="pm">± ${c}</span></span>
        <span class="track"><span class="fill" style="width:${v}%"></span><span class="ci" style="left:${lo}%;width:${hi - lo}%"></span></span>
      </div>`;
    }).join("");
  }
  panel("p-imp", "imp", "impCI");
  panel("p-win", "win", "winCI");
})();

(function () {
  const D = window.ARCHEVAL, P = D.pairwise;
  const ag = P.order.map(id => D.agents.find(a => a.id === id));
  const pick = document.getElementById("pick"), mx = document.getElementById("mx");
  let cur = "all";
  pick.innerHTML = [{ id: "all", name: "All 15 tasks" }, ...D.tasks].map(t =>
    `<button class="tp" data-t="${t.id}" aria-pressed="${t.id === cur}">${t.name}</button>`).join("");
  /* The eye should land on the best agent: rows and columns are sorted by the win rate on the selected tasks,
     the win rate is a crimson bar beside the name, and the cells are quiet (a pale tint where the row agent wins). */
  function cell(v) {
    if (v == null) return '<td class="self"></td>';
    if (v > 50) return `<td class="w" style="background:rgba(165,28,48,${(.05 + .20 * (v - 50) / 50).toFixed(2)})">${v}%</td>`;
    return `<td class="l">${v}%</td>`;
  }
  function draw() {
    const m = cur === "all" ? P.all : P.tasks[cur];
    const mean = m.map(r => r.filter(v => v != null).reduce((x, y) => x + y, 0) / 5);
    const ord = ag.map((_, i) => i).sort((x, y) => mean[y] - mean[x]);
    const best = ag[ord[0]];
    const where = cur === "all" ? "over all 15 tasks" : "on " + D.tasks.find(t => t.id === cur).name;
    mx.innerHTML = `<p class="pw-best">Best ${where}: <b>${best.model}</b>, ${Math.round(mean[ord[0]])}% win rate</p>
      <table class="pw"><thead><tr><th></th><th></th><th class="avg">Win rate</th>${ord.map(j => `<th>vs ${ag[j].short}</th>`).join("")}</tr></thead><tbody>${
      ord.map((i, r) => `<tr class="${r === 0 ? "top" : ""}"><td class="rk">${r + 1}</td><th>${ag[i].model}</th><td class="avg"><b>${Math.round(mean[i])}%</b><span class="wb"><span style="width:${mean[i]}%"></span></span></td>${ord.map(j => cell(m[i][j])).join("")}</tr>`).join("")}</tbody></table>`;
  }
  pick.addEventListener("click", e => {
    const b = e.target.closest("button[data-t]"); if (!b) return;
    cur = b.dataset.t; pick.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); draw();
  });
  draw();
})();
