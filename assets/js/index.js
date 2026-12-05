(function () {
  const D = window.ARCHEVAL, AE = window.AE;
  document.getElementById("arch2").href = D.arch2;

  /* ---------- hero ---------- */
  document.getElementById("leads").innerHTML = AE.orgs(D.leads);
  document.getElementById("task-orgs").innerHTML = AE.orgs(D.taskInstitutions);
  AE.die(document.getElementById("die"), "tasks.html");

  /* ---------- arena: the two numbers people compare, head-to-head win rate and Beat-Improved ---------- */
  const COLS = [
    { k: "win", ci: "winCI", label: "Head-to-head win rate" },
    { k: "imp", ci: "impCI", label: "Beat-Improved" },
  ];
  let sort = "win";
  const dag = a => a.later ? '<sup class="dag">†</sup>' : "";
  const bar = (v, ci) => `<div class="wbar big"><span class="f" style="width:${v}%"></span><span class="ci" style="left:${Math.max(0, v - ci)}%;width:${Math.min(100, v + ci) - Math.max(0, v - ci)}%"></span></div>`;
  const board = document.getElementById("board");
  function render() {
    const rs = [...D.agents].sort((x, y) => (y[sort] - x[sort]) || (y.win - x.win));
    let h = `<table class="rank arena"><thead><tr><th class="rk">Rank</th><th>Model</th><th>Harness</th>${COLS.map(c =>
      `<th${c.k === sort ? ' aria-sort="descending" class="on"' : ""}><button data-sort="${c.k}">${c.label} ${c.k === sort ? "↓" : "↕"}</button></th>`).join("")}</tr></thead><tbody>`;
    rs.forEach((a, i) => {
      h += `<tr><td class="rk">${i + 1}</td><td>${a.model}${dag(a)} <span class="eff">(${a.effort})</span></td><td>${a.harness}</td>${COLS.map(c =>
        `<td><div class="mc"><span class="mv"><b>${a[c.k]}%</b> <span class="pm">± ${a[c.ci]}</span></span>${bar(a[c.k], a[c.ci])}</div></td>`).join("")}</tr>`;
    });
    board.innerHTML = h + "</tbody></table>";
    board.querySelectorAll("button[data-sort]").forEach(b => b.addEventListener("click", () => { sort = b.dataset.sort; render(); }));
  }
  document.getElementById("board-title").innerHTML = `ArchEval ${D.version} arena / <a href="tasks.html">${D.tasks.length} tasks ↗</a>`;
  document.getElementById("foot").innerHTML =
    `Head-to-head win rate: the chance that a run beats a run of another agent on the same task. Beat-Improved: the share of runs that beat every baseline, including the improved one. ± 95% interval.<br>† Ran later, on a newer release of Antigravity. <a href="results.html">Full results, cost and every run →</a>`;
  render();
})();
