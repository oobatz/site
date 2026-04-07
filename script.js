// Replace these placeholders with production contact details.
const siteConfig = {
  phoneDisplay: "+7 (700) 000-00-00",
  phoneHref: "tel:+77000000000",
  emailDisplay: "hello@biggroupconstruction.kz",
  emailHref: "mailto:hello@biggroupconstruction.kz",
  addressDisplay: "г. Алматы, ул. Примерная, 24",
};

function applyContactData() {
  document.querySelectorAll("[data-phone-link]").forEach((link) => {
    link.setAttribute("href", siteConfig.phoneHref);
  });

  document.querySelectorAll("[data-phone-label]").forEach((node) => {
    node.textContent = siteConfig.phoneDisplay;
  });

  document.querySelectorAll("[data-phone-label-short]").forEach((node) => {
    node.textContent = siteConfig.phoneDisplay;
  });

  document.querySelectorAll("[data-email-link]").forEach((link) => {
    link.setAttribute("href", siteConfig.emailHref);
  });

  document.querySelectorAll("[data-email-label]").forEach((node) => {
    node.textContent = siteConfig.emailDisplay;
  });

  const addressNode = document.querySelector("[data-address-label]");
  if (addressNode) {
    addressNode.textContent = siteConfig.addressDisplay;
  }
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, activeObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
  );

  items.forEach((item) => observer.observe(item));
}

function setupHeaderAndNav() {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");

  const setHeaderState = () => {
    document.body.classList.toggle("scrolled", window.scrollY > 20);
  };

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  if (!navToggle || !nav) {
    return;
  }

  const closeNav = () => {
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNav();
    }
  });
}

function setupMobileCall() {
  const mobileCall = document.querySelector(".mobile-call");
  if (!mobileCall) {
    return;
  }

  const toggleVisibility = () => {
    const shouldShow = window.innerWidth <= 720 && window.scrollY > 280;
    mobileCall.classList.toggle("is-visible", shouldShow);
  };

  toggleVisibility();
  window.addEventListener("scroll", toggleVisibility, { passive: true });
  window.addEventListener("resize", toggleVisibility);
}

function setupLightbox() {
  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImage = document.querySelector("[data-lightbox-image]");
  const lightboxTitle = document.querySelector("[data-lightbox-title]");
  const lightboxCaption = document.querySelector("[data-lightbox-caption]");
  const triggerCards = document.querySelectorAll(".gallery-card");
  const closeButtons = document.querySelectorAll("[data-lightbox-close]");

  if (!lightbox || !lightboxImage || !triggerCards.length) {
    return;
  }

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    lightboxImage.setAttribute("src", "");
    lightboxImage.setAttribute("alt", "");
  };

  triggerCards.forEach((card) => {
    card.addEventListener("click", () => {
      lightboxImage.setAttribute("src", card.dataset.image || "");
      lightboxImage.setAttribute("alt", card.dataset.title || "");
      lightboxTitle.textContent = card.dataset.title || "";
      lightboxCaption.textContent = card.dataset.caption || "";
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeLightbox);
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
}

function applyYear() {
  const yearNode = document.querySelector("[data-year]");
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear().toString();
  }
}

applyContactData();
applyYear();
setupReveal();
setupHeaderAndNav();
setupMobileCall();
setupLightbox();
