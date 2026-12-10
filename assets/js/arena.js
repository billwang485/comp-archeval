(function () {
  const D = window.ARCHEVAL;
  const rs = [...D.agents].sort((x, y) => y.win - x.win);
  document.getElementById("p-win").innerHTML = rs.map((a, i) => {
    const v = a.win, c = a.winCI, lo = Math.max(0, v - c), hi = Math.min(100, v + c);
    return `<div class="bar-row${i === 0 ? " first" : ""}">
      <span class="rk">${i + 1}</span>
      <span class="nm">${a.model}<span class="h">${a.harness}</span></span>
      <span class="val"><b>${v}%</b> <span class="pm">± ${c}</span></span>
      <span class="track"><span class="fill" style="width:${v}%"></span><span class="ci" style="left:${lo}%;width:${hi - lo}%"></span></span>
    </div>`;
  }).join("");
})();

(function () {
  const D = window.ARCHEVAL, P = D.pairwise;
  const ag = P.order.map(id => D.agents.find(a => a.id === id));
  const pick = document.getElementById("pick"), mx = document.getElementById("mx");
  let cur = "all";
  pick.innerHTML = [{ id: "all", name: "All 15 tasks" }, ...D.tasks].map(t =>
    `<button class="tp" data-t="${t.id}" aria-pressed="${t.id === cur}">${t.name}</button>`).join("");
  function color(v) {
    if (v === 50) return "background:#F3F3F3";
    if (v > 50) { const k = (v - 50) / 50; return `background:rgba(165,28,48,${(.12 + .88 * k).toFixed(2)});color:${k > .45 ? "#fff" : "#0A0A0A"}`; }
    const k = (50 - v) / 50; return `background:rgba(70,78,90,${(.06 + .34 * k).toFixed(2)})`;
  }
  function draw() {
    const m = cur === "all" ? P.all : P.tasks[cur];
    const mean = m.map(r => Math.round(r.filter(v => v != null).reduce((x, y) => x + y, 0) / 5));
    mx.innerHTML = `<table class="pw"><thead><tr><th></th>${ag.map(a => `<th>vs ${a.short}</th>`).join("")}<th class="avg">Win rate</th></tr></thead><tbody>${
      ag.map((a, i) => `<tr><th>${a.model}</th>${m[i].map(v => v == null ? '<td class="self"></td>' : `<td style="${color(v)}">${v}%</td>`).join("")}<td class="avg"><b>${mean[i]}%</b></td></tr>`).join("")}</tbody></table>`;
  }
  pick.addEventListener("click", e => {
    const b = e.target.closest("button[data-t]"); if (!b) return;
    cur = b.dataset.t; pick.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); draw();
  });
  draw();
})();
