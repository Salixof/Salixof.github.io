(function () {
  "use strict";

  var SVG_ICONS = {
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2.5-6 4 12 2.5-6H21"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h8"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
    calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="16" y2="11"/><line x1="8" y1="16" x2="8" y2="16.01"/><line x1="12" y1="16" x2="12" y2="16.01"/><line x1="16" y1="16" x2="16" y2="16.01"/><line x1="8" y1="21" x2="8" y2="21.01"/><line x1="12" y1="21" x2="12" y2="21.01"/><line x1="16" y1="21" x2="16" y2="21.01"/></svg>',
    meter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 9 9"/><path d="M12 3v9l6 3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/></svg>'
  };

  var state = { activeModal: null };

  // ---------- Рендер каталога ----------
  function renderProducts() {
    var grid = document.getElementById("productGrid");
    if (!grid) return;
    grid.innerHTML = PRODUCTS.map(function (p) {
      return (
        '<article class="card reveal" data-id="' + p.id + '">' +
        '<div class="card__media grad-' + p.accent + '">' + SVG_ICONS[p.icon] + "</div>" +
        '<div class="card__body">' +
        '<div class="card__chips">' +
        p.chips.map(function (c) { return '<span class="chip chip--' + p.accent + '">' + c + "</span>"; }).join("") +
        "</div>" +
        '<h3 class="card__title">' + p.title + "</h3>" +
        '<p class="card__text">' + p.desc + "</p>" +
        '<ul class="card__list">' +
        p.features.slice(0, 4).map(function (f) { return "<li>" + f + "</li>"; }).join("") +
        "</ul>" +
        '<div class="card__foot">' +
        '<div class="card__meta">' +
        '<span class="card__platform">' + p.platform + "</span>" +
        '<span class="card__price">' + p.price + "</span>" +
        "</div>" +
        '<button class="btn btn--line" data-open="' + p.id + '">Подробнее</button>' +
        "</div>" +
        "</div>" +
        "</article>"
      );
    }).join("");

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-open]");
      if (btn) openModal(btn.getAttribute("data-open"));
    });

    observeReveals();
  }

  // ---------- Рендер контактов ----------
  function renderContacts() {
    var wrap = document.getElementById("contactsWrap");
    if (!wrap) return;
    wrap.innerHTML = CONTACTS.map(function (c) {
      return (
        '<a class="contact" href="' + c.href + '"' + (c.label === "Telegram" ? ' target="_blank" rel="noopener"' : "") + ">" +
        '<div class="contact__icon grad-a">' + SVG_ICONS[c.icon] + "</div>" +
        "<div><span class=\"contact__label\">" + c.label + "</span>" +
        '<span class="contact__value">' + c.value + "</span></div>" +
        "</a>"
      );
    }).join("");
  }

  // ---------- Модальное окно ----------
  function openModal(id) {
    var p = PRODUCTS.find(function (x) { return x.id === id; });
    if (!p) return;
    state.activeModal = id;
    var modal = document.getElementById("modal");

    document.getElementById("modalIcon").className = "modal__icon modal__icon--large grad-" + p.accent;
    document.getElementById("modalIcon").innerHTML = SVG_ICONS[p.icon];
    document.getElementById("modalChips").innerHTML = p.chips
      .map(function (c) { return '<span class="chip chip--' + p.accent + '">' + c + "</span>"; })
      .join("");
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalDesc").textContent = p.desc;
    document.getElementById("modalList").innerHTML = p.features.map(function (f) { return "<li>" + f + "</li>"; }).join("");
    document.getElementById("modalMeta").innerHTML =
      '<span class="modal__meta-item"><span class="modal__meta-label">Платформа</span><span class="modal__meta-value">' + p.platform + "</span></span>";
    document.getElementById("modalPrice").textContent = p.price;

    var buy = document.getElementById("modalBuy");
    var subject = encodeURIComponent("Покупка: " + p.title);
    buy.href = "mailto:" + SITE.email + "?subject=" + subject;

    document.getElementById("modalPayIntro").textContent = PAYMENT.intro;
    document.getElementById("modalMethods").innerHTML = PAYMENT.methods.map(function (m) {
      return "<li><span class=\"modal-method__label\">" + m.label + "</span><span class=\"modal-method__value\">" + m.value + "</span></li>";
    }).join("");

    var tg = document.getElementById("modalTelegram");
    var ma = document.getElementById("modalMail");
    tg.href = "https://t.me/" + SITE.telegram.replace("@", "");
    ma.href = "mailto:" + SITE.email + "?subject=" + subject;

    modal.classList.add("modal--open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    var modal = document.getElementById("modal");
    if (!modal) return;
    modal.classList.remove("modal--open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    state.activeModal = null;
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-close-modal]")) closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  // ---------- Навигация ----------
  var nav = document.getElementById("nav");
  var burger = document.getElementById("burger");
  var navLinks = document.getElementById("navLinks");

  function onScroll() {
    if (window.scrollY > 10) nav.classList.add("nav--scrolled");
    else nav.classList.remove("nav--scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("nav--open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });

  navLinks.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("nav--open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  // ---------- Появление при прокрутке ----------
  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  function observeReveals() {
    document.querySelectorAll(".reveal:not(.reveal--in)").forEach(function (el) {
      staggerReveal(el);
      revealObserver.observe(el);
    });
  }

  function staggerReveal(el) {
    var parent = el.closest(".grid");
    if (parent) {
      var children = Array.prototype.slice.call(parent.children);
      var idx = children.indexOf(el);
      el.style.transitionDelay = Math.min(idx * 70, 420) + "ms";
    }
  }

  // ---------- Счётчики в статистике ----------
  function animateCounts() {
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      if (isNaN(target)) return;
      var start = performance.now();
      var duration = 900;
      function step(now) {
        var p = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  var statsObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounts();
          statsObserver.disconnect();
        }
      });
    },
    { threshold: 0.4 }
  );
  var statsEl = document.querySelector(".hero__stats");
  if (statsEl) statsObserver.observe(statsEl);

  // ---------- Инициализация ----------
  renderProducts();
  renderContacts();
  observeReveals();
})();