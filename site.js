// Put your sales WhatsApp number here, digits only with country code, e.g. "9715XXXXXXXX"
const SALES_WHATSAPP = "";

document.getElementById("yr").textContent = new Date().getFullYear();

const form = document.getElementById("lead");
if (form) form.onsubmit = e => {
  e.preventDefault();
  const f = new FormData(form), note = document.getElementById("note");
  if (!SALES_WHATSAPP) { note.textContent = "Booking is not connected yet. Please contact us directly."; return; }
  const text = `Hi, I'm ${f.get("name")} from ${f.get("business")}. ${form.dataset.ask} ${f.get("topic")}.`;
  window.open(`https://wa.me/${SALES_WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  note.textContent = "WhatsApp is opening with your message. Press send there.";
};

const sticky = document.querySelector(".sticky");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  const seen = new Map(), bar = new IntersectionObserver(es => { es.forEach(e => seen.set(e.target, e.isIntersecting)); if (sticky) sticky.classList.toggle("off", [...seen.values()].some(Boolean)); });
  [document.querySelector("header"), document.getElementById("demo")].forEach(el => el && bar.observe(el));
} else document.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
