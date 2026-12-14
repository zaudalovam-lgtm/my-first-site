"use strict";

function initMenu() {
  const button = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  if (!button || !menu) return;

  const closeMenu = () => {
    menu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    button.setAttribute("aria-expanded", "false");
    button.querySelector(".menu-toggle__label").textContent = "Меню";
  };

  button.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    button.querySelector(".menu-toggle__label").textContent = isOpen ? "Закрыть" : "Меню";
  });

  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
}


function initTabs() {
  document.querySelectorAll("[data-tabs]").forEach((tabsBlock) => {
    const tabs = tabsBlock.querySelectorAll("[data-tab]");
    const panels = tabsBlock.querySelectorAll("[data-panel]");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;

        tabs.forEach((item) => {
          const isActive = item === tab;
          item.classList.toggle("is-active", isActive);
          item.setAttribute("aria-selected", String(isActive));
        });

        panels.forEach((panel) => {
          panel.hidden = panel.dataset.panel !== target;
        });
      });
    });
  });
}


function initAccordion() {
  document.querySelectorAll("[data-accordion]").forEach((accordion) => {
    const buttons = accordion.querySelectorAll("[data-accordion-button]");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const item = button.closest(".accordion-item");
        const content = item.querySelector("[data-accordion-content]");
        const willOpen = button.getAttribute("aria-expanded") !== "true";

        buttons.forEach((otherButton) => {
          const otherItem = otherButton.closest(".accordion-item");
          otherButton.setAttribute("aria-expanded", "false");
          otherButton.querySelector("span").textContent = "+";
          otherItem.classList.remove("is-open");
          otherItem.querySelector("[data-accordion-content]").hidden = true;
        });

        if (willOpen) {
          button.setAttribute("aria-expanded", "true");
          button.querySelector("span").textContent = "−";
          item.classList.add("is-open");
          content.hidden = false;
        }
      });
    });
  });
}


function initSlider() {
  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const slides = slider.querySelectorAll("[data-slide]");
    const prevButton = document.querySelector("[data-slider-prev]");
    const nextButton = document.querySelector("[data-slider-next]");
    const counter = document.querySelector("[data-slider-counter]");
    if (!slides.length || !prevButton || !nextButton || !counter) return;

    let currentIndex = 0;

    const showSlide = (index) => {
      currentIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.hidden = slideIndex !== currentIndex;
      });
      counter.textContent = `${currentIndex + 1} из ${slides.length}`;
    };

    prevButton.addEventListener("click", () => showSlide(currentIndex - 1));
    nextButton.addEventListener("click", () => showSlide(currentIndex + 1));
    showSlide(currentIndex);
  });
}


function initModal() {
  const modal = document.querySelector("[data-modal]");
  const openButtons = document.querySelectorAll("[data-modal-open]");
  const closeButton = document.querySelector("[data-modal-close]");
  if (!modal || !closeButton) return;

  let lastFocusedElement = null;

  openButtons.forEach((button) => {
    button.addEventListener("click", () => {
      lastFocusedElement = button;
      modal.showModal();
    });
  });

  const closeModal = () => {
    modal.close();
    lastFocusedElement?.focus();
  };

  closeButton.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
}


function initForm() {
  const form = document.querySelector("[data-form]");
  const message = document.querySelector("[data-form-message]");
  if (!form || !message) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const hasAgreement = form.elements.agreement.checked;
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    message.classList.remove("is-error", "is-success");

    if (!name || !email || !hasAgreement) {
      message.textContent = "Заполните поля и подтвердите согласие.";
      message.classList.add("is-error");
      return;
    }

    if (!isEmailValid) {
      message.textContent = "Проверьте формат email.";
      message.classList.add("is-error");
      return;
    }

    message.textContent = `${name}, форма заполнена успешно. Отправка на сервер не выполнялась.`;
    message.classList.add("is-success");
    form.reset();
  });
}


function initCookies() {
  const banner = document.querySelector("[data-cookies]");
  const button = document.querySelector("[data-cookies-accept]");
  if (!banner || !button) return;

  button.addEventListener("click", () => {
    banner.hidden = true;
  });
}

initMenu();
initTabs();
initAccordion();
initSlider();
initModal();
initForm();
initCookies();