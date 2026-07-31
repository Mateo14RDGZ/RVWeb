const business = {
  // Completar estos tres datos antes de publicar.
  whatsapp: "",
  phoneLabel: "A confirmar",
  email: "",
  address: "Montevideo, Uruguay",
};

const vehicles = [
  { type: "suv", name: "SUV Graphite", year: "2022", km: "48.000 km", fuel: "Nafta", transmission: "Automática", color: "Graphite", tag: "Destacado" },
  { type: "sedan", name: "Sedán Pearl", year: "2021", km: "62.000 km", fuel: "Nafta", transmission: "Manual", color: "Pearl", tag: "Oportunidad" },
  { type: "hatchback", name: "Hatch Silver", year: "2020", km: "71.000 km", fuel: "Nafta", transmission: "Manual", color: "Silver", tag: "Disponible" },
];

const grid = document.querySelector("#vehicle-grid");
function renderVehicles(filter = "todos") {
  const visible = vehicles.filter((vehicle) => filter === "todos" || vehicle.type === filter);
  grid.innerHTML = visible.map((vehicle, index) => `
    <article class="vehicle-card">
      <div class="vehicle-image ${vehicle.color.toLowerCase()}">
        <span class="tag">${vehicle.tag}</span>
        <button class="heart" aria-label="Guardar ${vehicle.name}">♡</button>
      </div>
      <div class="vehicle-info">
        <div class="vehicle-title"><div><p>${vehicle.type}</p><h3>${vehicle.name}</h3></div><strong>${vehicle.year}</strong></div>
        <div class="vehicle-details"><span>${vehicle.km}</span><span>${vehicle.fuel}</span><span>${vehicle.transmission}</span></div>
        <a href="#contacto" class="vehicle-link" data-vehicle="${vehicle.name}">Consultar vehículo <span>↗</span></a>
      </div>
    </article>`).join("");
}
renderVehicles();

document.querySelectorAll(".filter").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  renderVehicles(button.dataset.filter);
}));

document.addEventListener("click", (event) => {
  const vehicleLink = event.target.closest("[data-vehicle]");
  if (vehicleLink) document.querySelector("#message").value = `Hola, quisiera consultar por ${vehicleLink.dataset.vehicle}.`;
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", () => { nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); });

const phoneLink = document.querySelector("#phone-link");
const emailLink = document.querySelector("#email-link");
document.querySelector("#phone-label").textContent = business.phoneLabel;
document.querySelector("#email-label").textContent = business.email || "A confirmar";
document.querySelector("#address-label").textContent = business.address;
phoneLink.href = business.whatsapp ? `https://wa.me/${business.whatsapp}` : "#contact-form";
emailLink.href = business.email ? `mailto:${business.email}` : "#contact-form";

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  if (!business.whatsapp) {
    document.querySelector("#form-note").textContent = "Falta configurar el número de WhatsApp en script.js.";
    return;
  }
  const text = `Hola RV Automóviles, soy ${data.get("name")} (${data.get("phone")}).%0AConsulta: ${data.get("interest")}.%0A${data.get("message") || ""}`;
  window.open(`https://wa.me/${business.whatsapp}?text=${encodeURI(text)}`, "_blank", "noopener,noreferrer");
});

document.querySelector("#year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) entry.target.classList.add("in-view");
}), { threshold: 0.12 });
document.querySelectorAll(".section-head, .vehicle-card, .trust-content, .trust-visual, .finance-inner, .contact-grid").forEach((el) => observer.observe(el));
