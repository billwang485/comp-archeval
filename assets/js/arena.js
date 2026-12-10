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
