(function () {
  const D = window.ARCHEVAL, AE = window.AE;
  AE.die(document.getElementById("die"), "");

  const ag = [...D.agents].sort((a, b) => b.win - a.win);
  document.getElementById("list").innerHTML = D.areas.map(a => {
    const ts = D.tasks.filter(t => t.area === a.id);
    return `<div class="area-group" data-area="${a.id}"><div class="area-head">${a.name}</div>` + ts.map(t => `
      <div class="task-row" id="${t.id}">
        <div class="tn">${t.name}</div>
        <div>${t.ask}</div>
        <div class="tb"><span class="ta">Baselines</span>${t.baselines}</div>
        <div>${ag.map(x => `<div class="mini-row"><span>${x.model}</span><span class="mini">${[...t.runs[x.id]].map((r, i) => `<span class="run ${r}" tabindex="0" data-tip="${x.model}, run ${i + 1}: ${AE.runLabel[r]}"></span>`).join("")}</span></div>`).join("")}</div>
      </div>`).join("") + `</div>`;
  }).join("");
  AE.areaTabs(document.getElementById("areas"), "all", id => document.querySelectorAll("#list .area-group").forEach(g => g.hidden = id !== "all" && g.dataset.area !== id));
  document.getElementById("key").innerHTML = ["I", "P", "N", "C", "X"].map(r => `<span class="key"><span class="run ${r}"></span>${AE.runLabel[r]}</span>`).join("");
  document.querySelectorAll("#list [data-tip]").forEach(e => AE.tipOn(e, e.dataset.tip));
})();
/* A block on the chip links to a task: show every area again so the jump always lands. */
document.getElementById("die").addEventListener("click", () => {
  document.querySelectorAll("#list .area-group").forEach(g => g.hidden = false);
  document.querySelectorAll("#areas button").forEach(b => b.setAttribute("aria-pressed", b.dataset.area === "all"));
});

/* A link to a part of the folded example opens it. */
(function () {
  const d = document.getElementById("example");
  const open = () => { if (["#how", "#baselines", "#checks", "#example"].includes(location.hash)) d.open = true; };
  window.addEventListener("hashchange", open); open();
})();
