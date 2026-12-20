// JavaScript compartido del sitio.
const themeStorageKey = "centro-apoyo-theme";
const storedTheme = window.localStorage.getItem(themeStorageKey);
document.documentElement.dataset.theme = storedTheme === "dark" ? "dark" : "light";

document.addEventListener("DOMContentLoaded", function () {
  const themeButtons = document.querySelectorAll("[data-theme-toggle]");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";

    themeButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute("aria-label", isDark ? "Activar modo claro" : "Activar modo oscuro");
      button.querySelector("span").textContent = isDark ? "Modo claro" : "Modo oscuro";
      button.querySelector("i").className = isDark ? "bi bi-sun" : "bi bi-moon-stars";
    });
  }

  applyTheme(storedTheme === "dark" ? "dark" : "light");
  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      window.localStorage.setItem(themeStorageKey, nextTheme);
      applyTheme(nextTheme);
    });
  });

  const siteHeader = document.querySelector(".site-header");
  const backToTopButton = document.querySelector("[data-back-to-top]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateScrollControls() {
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
    }
    if (backToTopButton) {
      backToTopButton.hidden = window.scrollY < 400;
    }
  }

  updateScrollControls();
  window.addEventListener("scroll", updateScrollControls, { passive: true });

  if (backToTopButton) {
    backToTopButton.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  if (!reducedMotion && "IntersectionObserver" in window) {
    const sections = document.querySelectorAll("main section");
    if (sections.length) {
      document.documentElement.classList.add("motion-enabled");
      const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      sections.forEach(function (section) {
        section.classList.add("reveal");
        revealObserver.observe(section);
      });
    }
  }

  const filterButtons = document.querySelectorAll(".level-filter");
  const serviceCards = document.querySelectorAll(".service-card");
  const filterResult = document.getElementById("resultadoFiltro");

  if (filterButtons.length && serviceCards.length && filterResult) {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const selectedLevel = button.dataset.level;
        let visibleCount = 0;

        serviceCards.forEach(function (card) {
          const levels = card.dataset.levels.split(" ");
          const isVisible = selectedLevel === "todos" || levels.includes(selectedLevel);
          card.hidden = !isVisible;
          if (isVisible) {
            visibleCount += 1;
          }
        });

        filterButtons.forEach(function (filterButton) {
          const isActive = filterButton === button;
          filterButton.setAttribute("aria-pressed", String(isActive));
          filterButton.classList.toggle("btn-primary", isActive);
          filterButton.classList.toggle("btn-outline-primary", !isActive);
        });

        const noun = visibleCount === 1 ? "opción de apoyo" : "opciones de apoyo";
        filterResult.textContent = "Mostrando " + visibleCount + " " + noun + ".";
      });
    });
  }

  const serviceModal = document.getElementById("detalleServicioModal");
  if (serviceModal) {
    serviceModal.addEventListener("show.bs.modal", function (event) {
      const trigger = event.relatedTarget;
      if (!(trigger instanceof HTMLElement)) {
        return;
      }

      const title = serviceModal.querySelector("#modalServicioTitulo");
      const detail = serviceModal.querySelector("#modalServicioDetalle");
      const schedule = serviceModal.querySelector("#modalServicioHorario");
      const price = serviceModal.querySelector("#modalServicioPrecio");

      title.textContent = trigger.dataset.subject;
      detail.textContent = trigger.dataset.detail;
      schedule.textContent = trigger.dataset.schedule;
      price.textContent = trigger.dataset.price;
    });
  }

  const contactForm = document.getElementById("formContacto");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      contactForm.classList.add("was-validated");

      if (!contactForm.checkValidity()) {
        const firstInvalidField = contactForm.querySelector(":invalid");
        if (firstInvalidField instanceof HTMLElement) {
          firstInvalidField.focus();
        }
        return;
      }

      const senderName = contactForm.querySelector("#nombre").value.trim();
      const confirmationModal = document.getElementById("confirmacionContactoModal");
      const confirmationText = document.getElementById("confirmacionContactoTexto");

      confirmationText.textContent = "Gracias, " + senderName + ". El mensaje quedó registrado en esta demostración.";
      contactForm.reset();
      contactForm.classList.remove("was-validated");
      bootstrap.Modal.getOrCreateInstance(confirmationModal).show();
    });
  }
});
