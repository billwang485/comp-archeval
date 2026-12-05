document.getElementById("contacts").innerHTML = window.ARCHEVAL.contact.map(c =>
  `<div class="contact-card"><p class="role">${c.role}</p><p class="nm">${c.name}</p><p class="af">${c.affiliation}</p><a class="mail" href="mailto:${c.email}">${c.email}</a></div>`).join("");
