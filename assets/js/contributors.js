(function () {
  const D = window.ARCHEVAL;
  document.getElementById("leads").innerHTML = window.AE.orgs(D.leads);
  document.getElementById("others").innerHTML = window.AE.orgs(D.taskInstitutions);
  /* A person: the name, then the institution's icon as a badge. */
  const card = lead => ([n, a]) => `<div><b>${n.slice(0, n.lastIndexOf(" ") + 1)}<span class="last">${n.slice(n.lastIndexOf(" ") + 1)}<img class="badge" src="assets/logos/i-${D.institutionIcons[a - 1]}.png" alt="${D.institutions[a - 1]}" title="${D.institutions[a - 1]}"></span></b>${lead && D.projectLeads.includes(n) ? '<em>Project lead</em>' : ""}</div>`;
  const isTask = ([n]) => D.taskContributors.includes(n);
  document.getElementById("team").innerHTML = D.authors.filter(x => !isTask(x) || D.projectLeads.includes(x[0])).map(card(true)).join("");
  document.getElementById("contributors").innerHTML = D.authors.filter(isTask).map(card(false)).join("");
})();
