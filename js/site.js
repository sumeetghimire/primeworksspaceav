(function () {
  const LOGO = "assets/prime-workspace-logo.png";
  const LOGO_ALT = "primeworkspaceAV";

  /** Child page → parent nav id for active highlight */
  const PARENT_MAP = {
    "how-we-work": "about",
    partners: "about",
    privacy: "contact",
  };

  const NAV = [
    { href: "index.html", label: "Home", id: "home" },
    { href: "about.html", label: "About", id: "about" },
    { href: "services.html", label: "Services", id: "services" },
    { href: "industries.html", label: "Industries", id: "industries" },
    { href: "projects.html", label: "Projects", id: "projects" },
    { href: "contact.html", label: "Contact", id: "contact" },
  ];

  function getActiveParent(page) {
    return PARENT_MAP[page] || page;
  }

  function isNavActive(item, activePage) {
    return getActiveParent(activePage) === item.id;
  }

  function renderNavItem(item, activePage) {
    var active = isNavActive(item, activePage) ? " is-active" : "";
    return (
      '<li class="nav-item">' +
      '<a href="' +
      item.href +
      '" class="nav-link' +
      active +
      '">' +
      item.label +
      "</a></li>"
    );
  }

  function renderHeader(activeId, variant) {
    var isHome = variant === "home";
    var items = NAV.map(function (item) {
      return renderNavItem(item, activeId);
    }).join("");

    return (
      '<header class="site-header' +
      (isHome ? "" : " site-header--inner") +
      '">' +
      '<div class="site-header__inner">' +
      '<a href="index.html" class="site-logo" aria-label="' +
      LOGO_ALT +
      ' home">' +
      '<img src="' +
      LOGO +
      '" alt="' +
      LOGO_ALT +
      '" class="site-logo__img" />' +
      "</a>" +
      '<nav class="site-nav" aria-label="Main">' +
      '<ul class="nav-list">' +
      items +
      "</ul></nav>" +
      '<a href="contact.html" class="btn btn--solid btn--nav-cta">Get in touch</a>' +
      '<button type="button" class="nav-toggle" aria-label="Open menu" aria-expanded="false">' +
      '<span></span><span></span><span></span>' +
      "</button></div></header>"
    );
  }

  function renderFooter() {
    return (
      '<footer class="site-footer">' +
      '<div class="container">' +
      '<div class="footer-grid">' +
      '<div><img src="' +
      LOGO +
      '" alt="' +
      LOGO_ALT +
      '" class="footer-logo" /></div>' +
      '<div><h2>Explore</h2><ul class="footer-links">' +
      '<li><a href="index.html">Home</a></li>' +
      '<li><a href="about.html">About</a></li>' +
      '<li><a href="services.html">Services</a></li>' +
      '<li><a href="industries.html">Industries</a></li>' +
      '<li><a href="projects.html">Projects</a></li>' +
      '<li><a href="how-we-work.html">How we work</a></li>' +
      '<li><a href="partners.html">Partners</a></li>' +
      "</ul></div>" +
      '<div><h2>Get in touch</h2>' +
      '<p><a href="mailto:sales@workspaceav.com.au">sales@workspaceav.com.au</a></p>' +
      '<p><a href="contact.html">Contact form</a></p>' +
      '<p class="footer-social"><a href="https://www.instagram.com/workspace_av/" target="_blank" rel="noopener">Instagram</a></p>' +
      "</div>" +
      '<div><h2>Head office</h2>' +
      '<p><a href="https://goo.gl/maps/thntTigZgRACQp9e9" target="_blank" rel="noopener">14/58 Box Rd,<br>Taren Point NSW 2229</a></p>' +
      "</div></div>" +
      '<p class="footer-copy">Copyright © 2025 ' +
      LOGO_ALT +
      ". All rights reserved.<br>" +
      'ABN 69 645 787 695 | ACN 645 787 695 · <a href="privacy.html">Privacy policy</a></p>' +
      "</div></footer>"
    );
  }

  function initNavToggle() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".site-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth <= 900) {
          header.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page") || "home";
    var variant = document.body.getAttribute("data-header") || (page === "home" ? "home" : "inner");
    var headerEl = document.getElementById("site-header");
    var footerEl = document.getElementById("site-footer");

    if (headerEl) headerEl.innerHTML = renderHeader(page, variant);
    if (footerEl) footerEl.innerHTML = renderFooter();
    initNavToggle();
  });
})();
