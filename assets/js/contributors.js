(function () {
  const D = window.ARCHEVAL;
  document.getElementById("leads").innerHTML = window.AE.orgs(D.leads, true);
  document.getElementById("inst").innerHTML = window.AE.orgs(D.taskInstitutions, true);
  document.getElementById("authors").innerHTML = D.authors.map(([n, a, eq]) =>
    `<div><b>${n}${eq ? " *" : ""}</b><span>${D.institutions[a - 1]}</span></div>`).join("");
})();
