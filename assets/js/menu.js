(function () {
  /* Mobile menu toggle */
  var toggleButton = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  if (toggleButton && nav) {
    nav.classList.add("is-collapsed");

    toggleButton.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggleButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  /* Interactive FAQ accordion */
  var faqTriggers = document.querySelectorAll(".faq-trigger");
  var i;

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
