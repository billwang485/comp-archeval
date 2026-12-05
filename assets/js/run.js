document.getElementById("copy").addEventListener("click", e => {
  navigator.clipboard.writeText(document.getElementById("bib").textContent).then(() => e.target.textContent = "Copied");
});
