(function () {
  const D = window.ARCHEVAL;
  document.getElementById("areas").innerHTML = D.areas.map(a => `<span>${a.name}</span>`).join("");
  document.getElementById("releases").innerHTML = D.releases.map((r, i) =>
    `<div class="release${i === 1 ? " current" : ""}"><span class="rn">${r.name}</span><span class="rs">${r.status === "TBD" ? '<span class="tbd">TBD</span>' : r.status}</span><p>${r.text}${r.link ? ` <a href="${r.link}">arXiv</a>` : ""}</p></div>`).join("");
})();
