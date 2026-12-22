
/* =========================================
   BATISEÑAL - JAVASCRIPT
========================================= */

// CONFIGURACIÓN DE WHATSAPP
// Reemplazar por el número real cuando corresponda.
const WHATSAPP_NUMBER = "54911XXXXXXXX";


/* =========================================
   MENÚ RESPONSIVE
========================================= */

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {

  menuButton.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú" : "Abrir menú"
    );

    menuButton.textContent = isOpen ? "✕" : "☰";

  });

  navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navigation.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menú");

      menuButton.textContent = "☰";

    });

  });

}


/* =========================================
   CREAR VENTANA DE CONTRATACIÓN
========================================= */

const modal = document.createElement("div");

modal.className = "modal-overlay";

modal.innerHTML = `
  <div class="modal-content" role="dialog" aria-modal="true"
       aria-labelledby="modal-title">

    <button class="modal-close" aria-label="Cerrar ventana">
      &times;
    </button>

    <div class="modal-header">
      <span class="section-tag">BIENVENIDO A BATISEÑAL</span>

      <h2 id="modal-title">
        CONTRATÁ TU <span>PLAN.</span>
      </h2>

      <p>
        Completá tus datos y nos pondremos en contacto con vos.
      </p>
    </div>

    <form id="contract-form">

      <div class="form-group">
        <label for="client-name">Nombre completo</label>
        <input
          type="text"
          id="client-name"
          placeholder="Ej: Juan Pérez"
          required
          minlength="3"
        >
      </div>

      <div class="form-group">
        <label for="client-phone">Teléfono</label>
        <input
          type="tel"
          id="client-phone"
          placeholder="Ej: 11 1234 5678"
          required
          minlength="8"
        >
      </div>

      <div class="form-group">
        <label for="client-email">Correo electrónico</label>
        <input
          type="email"
          id="client-email"
          placeholder="Ej: correo@email.com"
          required
        >
      </div>

      <div class="form-group">
        <label for="client-location">Localidad</label>
        <input
          type="text"
          id="client-location"
          placeholder="¿Dónde vivís?"
          required
        >
      </div>

      <div class="form-group">
        <label for="selected-plan">Plan elegido</label>

        <select id="selected-plan" required>
          <option value="">Seleccioná un plan</option>
          <option value="BATI BASIC - 100 MB - $15.000">
            BATI BASIC - 100 MB
          </option>
          <option value="BATI PLUS - 300 MB - $22.000">
            BATI PLUS - 300 MB
          </option>
          <option value="BATI MAX - 600 MB - $30.000">
            BATI MAX - 600 MB
          </option>
        </select>
      </div>

      <button type="submit" class="modal-submit">
        ENVIAR SOLICITUD
      </button>

      <button type="button" class="modal-whatsapp">
        CONTINUAR POR WHATSAPP
      </button>

      <p class="modal-disclaimer">
        Proyecto demostrativo. No se realizan contrataciones reales.
      </p>

    </form>

    <div class="success-message" hidden>

      <div class="success-icon">✓</div>

      <h3>¡SOLICITUD PREPARADA!</h3>

      <p>
        Gracias por elegir BATISEÑAL.
        Esta es una demostración de nuestro sistema de contratación.
      </p>

      <button class="success-close">
        VOLVER AL INICIO
      </button>

    </div>

  </div>
`;

document.body.appendChild(modal);


/* =========================================
   ELEMENTOS DEL MODAL
========================================= */

const contractForm = document.querySelector("#contract-form");

const modalClose = document.querySelector(".modal-close");

const successMessage = document.querySelector(".success-message");

const successClose = document.querySelector(".success-close");

const selectedPlan = document.querySelector("#selected-plan");

const whatsappButton = document.querySelector(".modal-whatsapp");


/* =========================================
   ABRIR Y CERRAR MODAL
========================================= */

function openModal(plan = "") {

  modal.classList.add("active");

  document.body.classList.add("modal-open");

  contractForm.hidden = false;
  successMessage.hidden = true;

  contractForm.reset();

  selectedPlan.value = plan;

  modalClose.focus();

}

function closeModal() {

  modal.classList.remove("active");

  document.body.classList.remove("modal-open");

}

modalClose.addEventListener("click", closeModal);

successClose.addEventListener("click", closeModal);

modal.addEventListener("click", event => {

  if (event.target === modal) {
    closeModal();
  }

});

document.addEventListener("keydown", event => {

  if (event.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }

});


/* =========================================
   SELECCIÓN DE PLANES
========================================= */

document.querySelectorAll(".plan-button").forEach(button => {

  button.addEventListener("click", event => {

    event.preventDefault();

    const card = button.closest(".plan-card");

    const planName = card.querySelector("h3").textContent.trim();

    const speed = card.querySelector(".plan-speed").textContent.trim();

    const price = card.querySelector(".plan-price strong").textContent.trim();

    const plan = `${planName} - ${speed} - ${price}`;

    openModal(plan);

  });

});


/* =========================================
   BOTONES GENERALES DE CONTRATACIÓN
========================================= */

const contactButton = document.querySelector(".contact .button-primary");

if (contactButton) {

  contactButton.addEventListener("click", event => {

    event.preventDefault();

    openModal();

  });

}


/* =========================================
   ENVÍO SIMULADO DEL FORMULARIO
========================================= */

contractForm.addEventListener("submit", event => {

  event.preventDefault();

  if (!contractForm.reportValidity()) {
    return;
  }

  contractForm.hidden = true;

  successMessage.hidden = false;

});


/* =========================================
   WHATSAPP
========================================= */

function getClientMessage() {

  const name = document.querySelector("#client-name").value.trim();

  const phone = document.querySelector("#client-phone").value.trim();

  const email = document.querySelector("#client-email").value.trim();

  const location = document.querySelector("#client-location").value.trim();

  const plan = selectedPlan.value;

  return `
¡Hola BATISEÑAL! Quiero consultar por un plan.

Nombre: ${name}
Teléfono: ${phone}
Correo: ${email}
Localidad: ${location}
Plan elegido: ${plan}
  `.trim();

}

function openWhatsApp(message) {

  if (WHATSAPP_NUMBER.includes("X")) {

    alert(
      "Primero tenés que configurar el número de WhatsApp en script.js."
    );

    return;

  }

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");

}

whatsappButton.addEventListener("click", () => {

  if (!contractForm.reportValidity()) {
    return;
  }

  openWhatsApp(getClientMessage());

});


/* =========================================
   BOTÓN FLOTANTE DE WHATSAPP
========================================= */

const floatingWhatsApp = document.createElement("a");

floatingWhatsApp.className = "floating-whatsapp";

floatingWhatsApp.href = "#contacto";

floatingWhatsApp.innerHTML = `
  <span>💬</span>
`;

floatingWhatsApp.setAttribute("aria-label", "Consultar por WhatsApp");

document.body.appendChild(floatingWhatsApp);

floatingWhatsApp.addEventListener("click", event => {

  event.preventDefault();

  openModal();

});


/* =========================================
   ANIMACIONES AL DESPLAZARSE
========================================= */

const animatedSections = document.querySelectorAll(
  ".section-heading, .plan-card, .benefit-card, .coverage-content"
);

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  animatedSections.forEach(section => {

    section.classList.add("reveal");

    observer.observe(section);

  });

}


// CONSULTA DE COBERTURA

const coverageForm = document.querySelector("#coverage-form");
const coverageInput = document.querySelector("#coverage-location");
const coverageResult = document.querySelector("#coverage-result");

if (coverageForm && coverageInput && coverageResult) {

  const coveredLocations = [
    "lanus",
    "lanús",
    "banfield",
    "lomas de zamora",
    "avellaneda",
    "remedios de escalada",
    "temperley",
    "gerli",
    "1824",
    "1826",
    "1828",
    "1832",
    "1834",
    "1870"
  ];

  coverageForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const location = coverageInput.value
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    if (!location) {
      coverageResult.className = "coverage-result unavailable";
      coverageResult.textContent = "Por favor, ingresá una localidad o código postal.";
      return;
    }

    const hasCoverage = coveredLocations.some((item) => {
      const normalizedItem = item
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

      return normalizedItem === location;
    });

    if (hasCoverage) {
      coverageResult.className = "coverage-result available";

      coverageResult.innerHTML = `
        <span class="coverage-result-icon">✓</span>
        <div>
          <strong>¡TENEMOS COBERTURA!</strong>
          <p>BATISEÑAL está disponible en ${coverageInput.value.trim()}.</p>
          <a href="#planes">DESCUBRÍ NUESTROS PLANES</a>
        </div>
      `;
    } else {
      coverageResult.className = "coverage-result unavailable";

      coverageResult.innerHTML = `
        <span class="coverage-result-icon">!</span>
        <div>
          <strong>TODAVÍA NO LLEGAMOS</strong>
          <p>Por ahora no tenemos cobertura registrada en ${coverageInput.value.trim()}.</p>
          <span>¡Seguimos trabajando para llegar a más lugares!</span>
        </div>
      `;
    }

  });

}


// BOTÓN VOLVER ARRIBA

const backToTop = document.createElement("button");

backToTop.className = "back-to-top";
backToTop.type = "button";
backToTop.innerHTML = "↑";
backToTop.setAttribute("aria-label", "Volver al inicio");

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// INDICADOR DE PROGRESO DE LECTURA

const scrollProgress = document.querySelector("#scroll-progress");

if (scrollProgress) {
  window.addEventListener("scroll", () => {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollableHeight > 0
      ? (window.scrollY / scrollableHeight) * 100
      : 0;

    scrollProgress.style.width = `${progress}%`;
  });
}
