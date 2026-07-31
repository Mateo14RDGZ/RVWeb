const business = {
  // Completar estos tres datos antes de publicar.
  whatsapp: "",
  phoneLabel: "A confirmar",
  email: "",
  address: "Montevideo, Uruguay",
};

// Stock disponible consultado en el sistema de gestión el 31/07/2026.
// No se publican matrículas ni datos de clientes.
const vehicles = [
  { type: "pickup", name: "Nissan 720", version: "Nafta", year: "1992", fuel: "Nafta", price: "U$S 7.500" },
  { type: "pickup", name: "Toyota Hilux", version: "2.4 Diésel", year: "1994", fuel: "Diésel", price: "U$S 14.300" },
  { type: "auto", name: "Citroën Xsara", version: "", year: "2000", fuel: "Consultar", price: "U$S 7.500" },
  { type: "auto", name: "Mitsubishi Lancer", version: "", year: "1995", fuel: "Consultar", price: "U$S 2.500" },
  { type: "auto", name: "Hyundai i10", version: "1.1 GLS", year: "2013", fuel: "Nafta", price: "U$S 9.500" },
  { type: "auto", name: "Fiat Uno CS", version: "1.3", year: "1991", fuel: "Nafta", price: "U$S 3.990" },
  { type: "pickup", name: "Mitsubishi L200", version: "4x2 Diésel", year: "2001", fuel: "Diésel", price: "U$S 10.500" },
  { type: "auto", name: "Nissan March", version: "", year: "2013", fuel: "Consultar", price: "U$S 9.900" },
  { type: "auto", name: "Suzuki Celerio", version: "", year: "2014", fuel: "Consultar", price: "U$S 8.800" },
  { type: "auto", name: "Fiat Way", version: "", year: "2017", fuel: "Consultar", price: "U$S 10.500" },
  { type: "auto", name: "Toyota Corolla GLI", version: "", year: "2009", fuel: "Consultar", price: "U$S 11.900" },
  { type: "auto", name: "Toyota Corolla TD", version: "2.0 XE", year: "2004", fuel: "Diésel", price: "U$S 14.900" },
  { type: "auto", name: "Toyota Corolla LE", version: "1.8 Automático", year: "2015", fuel: "Nafta", price: "U$S 16.500" },
  { type: "auto", name: "Toyota Etios", version: "1.5", year: "2015", fuel: "Nafta", price: "U$S 10.900" },
  { type: "auto", name: "Chevrolet Aveo LT", version: "", year: "2011", fuel: "Consultar", price: "U$S 8.500" },
  { type: "auto", name: "Chevrolet Spark", version: "", year: "2011", fuel: "Consultar", price: "U$S 8.200" },
  { type: "auto", name: "Chevrolet Corsa", version: "1.6", year: "2008", fuel: "Nafta", price: "U$S 7.500" },
  { type: "auto", name: "Volkswagen Gol G6", version: "", year: "2013", fuel: "Consultar", price: "U$S 10.500" },
  { type: "auto", name: "Toyota Corolla TD", version: "2.0", year: "2005", fuel: "Diésel", price: "U$S 13.000" },
  { type: "auto", name: "Peugeot 107", version: "", year: "2012", fuel: "Consultar", price: "U$S 7.000" },
];

const grid = document.querySelector("#vehicle-grid");
function renderVehicles(filter = "todos") {
  const visible = vehicles.filter((vehicle) => filter === "todos" || vehicle.type === filter);
  grid.innerHTML = visible.map((vehicle, index) => `
    <article class="vehicle-card">
      <div class="vehicle-image stock-${vehicle.type}">
        <span class="tag">Disponible</span>
        <button class="heart" aria-label="Guardar ${vehicle.name}">♡</button>
        <div class="vehicle-placeholder"><span>RV</span><small>Imagen ilustrativa</small></div>
      </div>
      <div class="vehicle-info">
        <div class="vehicle-title"><div><p>${vehicle.type === "pickup" ? "Pick-up" : "Auto"}</p><h3>${vehicle.name}</h3>${vehicle.version ? `<small>${vehicle.version}</small>` : ""}</div><strong>${vehicle.year}</strong></div>
        <div class="vehicle-price">${vehicle.price}</div>
        <div class="vehicle-details"><span>${vehicle.year}</span><span>${vehicle.fuel}</span><span>Detalles al consultar</span></div>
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
