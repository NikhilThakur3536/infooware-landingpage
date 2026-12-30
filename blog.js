// reading progress bar on articles
if (document.querySelector(".article")) {
  const bar = document.body.appendChild(document.createElement("div"));
  bar.className = "readbar";
  bar.setAttribute("aria-hidden", "true");
  const update = () => {
    const a = document.querySelector(".article").getBoundingClientRect();
    const done = Math.min(1, Math.max(0, (innerHeight - a.top) / a.height));
    bar.style.transform = `scaleX(${scrollY ? done : 0})`;
  };
  addEventListener("scroll", update, { passive: true });
  update();
}
