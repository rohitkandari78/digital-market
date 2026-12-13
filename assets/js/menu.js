(function () {
  function normalizeRoute(pathStr) {
    var clean = pathStr.split("?")[0].split("#")[0].replace(/\/+$/, "");
    var parts = clean.split("/");
    var last = (parts[parts.length - 1] || "").replace(/\.html$/i, "");
    var parent = parts.length > 1 ? parts[parts.length - 2] : "";

    if (parent === "services") {
      return "services/" + (last || "index");
    }
    if (last === "services") {
      return "services/index";
    }
    if (!last || last === "index") {
      return "index";
    }
    return last;
  }

  /* Highlight active navigation item and open service link */
  var currentRoute = normalizeRoute(window.location.pathname);
  var urlHelper = document.createElement("a");
  var navLinks = document.querySelectorAll(".nav-link");
  var subLinks = document.querySelectorAll(".dropdown-col-list a");
  var n;

  for (n = 0; n < navLinks.length; n += 1) {
    urlHelper.href = navLinks[n].getAttribute("href") || "";
    var navRoute = normalizeRoute(urlHelper.pathname);
    var isExactNav = navRoute === currentRoute;
    var isServiceSection = navRoute === "services/index" && currentRoute.indexOf("services/") === 0;

    if (isExactNav || isServiceSection) {
      navLinks[n].classList.add("is-active");
      if (isExactNav) {
        navLinks[n].setAttribute("aria-current", "page");
      }
    }
  }

  for (n = 0; n < subLinks.length; n += 1) {
    urlHelper.href = subLinks[n].getAttribute("href") || "";
    if (normalizeRoute(urlHelper.pathname) === currentRoute) {
      subLinks[n].classList.add("is-active");
      subLinks[n].setAttribute("aria-current", "page");
    }
  }

  /* Mobile menu toggle & Services accordion */
  var toggleButton = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  var dropdownItems = document.querySelectorAll(".nav-dropdown");
  var i;

  if (toggleButton && nav) {
    nav.classList.add("is-collapsed");

    toggleButton.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggleButton.setAttribute("aria-expanded", isOpen ? "true" : "false");

      if (!isOpen) {
        for (i = 0; i < dropdownItems.length; i += 1) {
          dropdownItems[i].classList.remove("is-open");
          var innerToggle = dropdownItems[i].querySelector(".nav-dropdown-toggle");
          if (innerToggle) {
            innerToggle.setAttribute("aria-expanded", "false");
          }
        }
      }
    });
  }

  for (i = 0; i < dropdownItems.length; i += 1) {
    (function (dropdown) {
      var trigger = dropdown.querySelector(".nav-dropdown-toggle");
      if (!trigger) {
        return;
      }

      trigger.addEventListener("click", function (event) {
        var isMobileMode = toggleButton && window.getComputedStyle(toggleButton).display !== "none";
        if (!isMobileMode) {
          return;
        }

        event.preventDefault();
        var isSubOpen = dropdown.classList.toggle("is-open");
        trigger.setAttribute("aria-expanded", isSubOpen ? "true" : "false");
      });
    })(dropdownItems[i]);
  }

  /* Interactive FAQ accordion */
  var faqTriggers = document.querySelectorAll(".faq-trigger");

  for (i = 0; i < faqTriggers.length; i += 1) {
    faqTriggers[i].addEventListener("click", function () {
      var item = this.closest(".faq-item");
      var icon = this.querySelector(".faq-icon");
      var isOpen = item.classList.toggle("is-open");

      this.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (icon) {
        icon.textContent = isOpen ? "-" : "+";
      }
    });
  }

  /* Category filter pills (services and blog) */
  var filterBars = document.querySelectorAll(".filter-bar");

  for (i = 0; i < filterBars.length; i += 1) {
    filterBars[i].addEventListener("click", function (event) {
      var btn = event.target.closest(".filter-btn");
      if (!btn) {
        return;
      }

      var filterValue = btn.getAttribute("data-filter");
      var targetSelector = this.getAttribute("data-target");
      var cards = document.querySelectorAll(targetSelector);
      var buttons = this.querySelectorAll(".filter-btn");
      var j;

      for (j = 0; j < buttons.length; j += 1) {
        buttons[j].classList.remove("is-active");
        buttons[j].setAttribute("aria-pressed", "false");
      }

      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");

      for (j = 0; j < cards.length; j += 1) {
        var category = cards[j].getAttribute("data-category");
        if (filterValue === "all" || category === filterValue) {
          cards[j].classList.remove("is-hidden");
        } else {
          cards[j].classList.add("is-hidden");
        }
      }
    });
  }
})();
