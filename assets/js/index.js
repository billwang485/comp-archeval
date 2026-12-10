(function () {
  const D = window.ARCHEVAL, AE = window.AE;

  /* Two panels, one number each: head-to-head win rate (arena) and Beat-Improved. Each is sorted by its own number. */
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
  const top = [...D.agents].sort((x, y) => y.imp - x.imp)[0];
  document.getElementById("lead-num").textContent = top.imp + "%";
  document.getElementById("lead-line").textContent = `of the runs of ${top.model}, the best of ${D.agents.length} agents, beat every baseline.`;

  /* Entry: the frosted pane with the name and tagline slides away as the page scrolls, and uncovers the ranking. */
  const stage = document.getElementById("stage"), glass = document.getElementById("glass");
  const still = window.matchMedia("(max-width: 900px), (max-height: 640px), (prefers-reduced-motion: reduce)");
  function slide() {
    if (still.matches) { glass.style.transform = ""; glass.style.opacity = ""; return; }
    const span = stage.offsetHeight - window.innerHeight;
    const p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, span)));
    glass.style.transform = `translateY(${-p * 100}%)`;
    glass.style.opacity = p > .85 ? String(1 - (p - .85) / .15) : "1";
    glass.style.pointerEvents = p > .5 ? "none" : "";
  }
  window.addEventListener("scroll", slide, { passive: true });
  window.addEventListener("resize", slide);
  slide();

  AE.die(document.getElementById("die"), "tasks.html");
  document.getElementById("leads").innerHTML = AE.orgs(D.leads);
  document.getElementById("task-orgs").innerHTML = AE.orgs(D.taskInstitutions);
})();
