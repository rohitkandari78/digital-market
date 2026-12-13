(function () {
  var toggleButton = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  if (!toggleButton || !nav) {
    return;
  }

  nav.classList.add("is-collapsed");

  toggleButton.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("is-open");
    toggleButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
})();
