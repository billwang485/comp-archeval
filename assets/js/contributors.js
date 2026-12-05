(function () {
  const D = window.ARCHEVAL;
  document.getElementById("leads").innerHTML = window.AE.orgs(D.leads);
  const card = lead => ([n, a]) => `<div><b>${n}</b>${lead && n === D.projectLead ? '<em>Project lead</em>' : ""}<span class="aff">${D.institutions[a - 1]}</span></div>`;
  document.getElementById("others").innerHTML = window.AE.orgs(D.taskInstitutions);
  const isTask = ([n]) => D.taskContributors.includes(n);
  document.getElementById("team").innerHTML = D.authors.filter(x => !isTask(x) || x[0] === D.projectLead).map(card(true)).join("");
  document.getElementById("contributors").innerHTML = D.authors.filter(isTask).map(card(false)).join("");
})();
