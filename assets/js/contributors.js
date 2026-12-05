(function () {
  const D = window.ARCHEVAL;
  document.getElementById("leads").innerHTML = D.leads.map(l =>
    `<span class="lead ${l.serif ? "serif" : "sans"}"><img src="${l.logo}" alt=""><span style="color:${l.color}">${l.name}</span></span>`).join("");
  document.getElementById("inst").innerHTML = D.taskInstitutions.map(i => `<span>${i}</span>`).join("");
  document.getElementById("authors").innerHTML = D.authors.map(([n, a, eq]) =>
    `<div><b>${n}${eq ? " *" : ""}</b><span>${D.institutions[a - 1]}</span></div>`).join("");
})();
