/* "Print this one" prints a single coloring page. Without this file the browser's own print prints them all. */
"use strict";
document.addEventListener("click", event => {
  const button = event.target.closest("[data-print]");
  if (!button) return;
  const page = document.getElementById(button.dataset.print);
  document.body.classList.add("one"); page.classList.add("chosen");
  const picture = page.querySelector("img");
  const go = () => { print(); document.body.classList.remove("one"); page.classList.remove("chosen"); };
  picture.decode().then(go, go);
});
