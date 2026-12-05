(function () {
  const D = window.ARCHEVAL, AE = window.AE;
  AE.die(document.getElementById("die"), "");

  const ag = [...D.agents].sort((a, b) => b.win - a.win);
  document.getElementById("list").innerHTML = D.areas.map(a => {
    const ts = D.tasks.filter(t => t.area === a.id);
    return `<div class="area-head">${a.name}</div>` + ts.map(t => `
      <div class="task-row" id="${t.id}">
        <div class="tn">${t.name}</div>
        <div>${t.ask}</div>
        <div class="tb"><span class="ta">Baselines</span>${t.baselines}</div>
        <div>${ag.map(x => `<div class="mini-row"><span>${x.model}</span><span class="mini">${[...t.runs[x.id]].map((r, i) => `<span class="run ${r}" tabindex="0" data-tip="${x.model}, run ${i + 1}: ${AE.runLabel[r]}"></span>`).join("")}</span></div>`).join("")}</div>
      </div>`).join("");
  }).join("");
  document.getElementById("key").innerHTML = ["I", "P", "N", "C", "X"].map(r => `<span class="key"><span class="run ${r}"></span>${AE.runLabel[r]}</span>`).join("");
  document.querySelectorAll("#list [data-tip]").forEach(e => AE.tipOn(e, e.dataset.tip));
})();
