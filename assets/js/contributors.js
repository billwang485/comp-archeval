(function () {
  const D = window.ARCHEVAL;
  document.getElementById("leads").innerHTML = window.AE.orgs(D.leads);
  const isStanford = o => o.name === "Stanford University";
  document.getElementById("others").innerHTML = window.AE.orgs(D.taskInstitutions.filter(o => !isStanford(o)));
  document.getElementById("advising").innerHTML = window.AE.orgs(D.taskInstitutions.filter(isStanford))
    + `<a class="org" href="${D.advisingTeam.url}" title="${D.advisingTeam.name}"><img class="wm" src="assets/logos/tbscience.png" alt="${D.advisingTeam.name}" style="height:34px"></a>`;
  /* A person: the name, then the institution's icon as a badge. */
  const card = lead => ([n, a]) => `<div><b>${n.slice(0, n.lastIndexOf(" ") + 1)}<span class="last">${n.slice(n.lastIndexOf(" ") + 1)}<img class="badge" src="assets/logos/i-${D.institutionIcons[a - 1]}.png" alt="${D.institutions[a - 1]}" title="${D.institutions[a - 1]}"></span></b>${lead && D.projectLeads.includes(n) ? '<em>Project lead</em>' : ""}</div>`;
  const isTask = ([n]) => D.taskContributors.includes(n);
  document.getElementById("team").innerHTML = D.authors.filter(x => (!isTask(x) || D.projectLeads.includes(x[0])) && !D.advisors.includes(x[0])).map(card(true)).join("");
  document.getElementById("advisors").innerHTML = D.authors.filter(x => D.advisors.includes(x[0])).map(card(false)).join("");
  document.getElementById("contributors").innerHTML = D.authors.filter(isTask).map(card(false)).join("");
})();
