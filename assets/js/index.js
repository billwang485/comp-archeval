(function () {
  const D = window.ARCHEVAL, AE = window.AE;
  document.getElementById("arch2").href = D.arch2;

  /* Two panels, one number each: head-to-head win rate (arena) and Beat-Improved. Each is sorted by its own number. */
  function panel(id, k, ci) {
    const rs = [...D.agents].sort((x, y) => (y[k] - x[k]) || (y.win - x.win));
    document.getElementById(id).innerHTML = rs.map((a, i) => {
      const v = a[k], c = a[ci], lo = Math.max(0, v - c), hi = Math.min(100, v + c);
      return `<div class="bar-row${i === 0 ? " first" : ""}">
        <span class="rk">${i + 1}</span>
        <span class="nm">${a.model}${a.later ? '<sup class="dag">†</sup>' : ""}<span class="h">${a.harness}</span></span>
        <span class="track"><span class="fill" style="width:${v}%"></span><span class="ci" style="left:${lo}%;width:${hi - lo}%"></span></span>
        <span class="val"><b>${v}%</b> <span class="pm">± ${c}</span></span>
      </div>`;
    }).join("");
  }
  panel("p-win", "win", "winCI");
  panel("p-imp", "imp", "impCI");

  AE.die(document.getElementById("die"), "tasks.html");
  document.getElementById("leads").innerHTML = AE.orgs(D.leads);
  document.getElementById("task-orgs").innerHTML = AE.orgs(D.taskInstitutions);
})();
