(function () {
  var forms = document.querySelectorAll(".js-inquiry-form");
  var f;

  if (!forms.length) {
    return;
  }

  function setupForm(form) {
    var statusBox = form.querySelector(".form-status");
    var nameInput = form.querySelector('[name="name"]');
    var phoneInput = form.querySelector('[name="phone"]');
    var emailInput = form.querySelector('[name="email"]');
    var cityInput = form.querySelector('[name="city"]');
    var serviceSelect = form.querySelector('[name="service"]');
    var messageInput = form.querySelector('[name="message"]');

    function clearErrors() {
      var errorNodes = form.querySelectorAll(".field-error");
      var i;

      for (i = 0; i < errorNodes.length; i += 1) {
        errorNodes[i].parentNode.removeChild(errorNodes[i]);
      }

      var invalidControls = form.querySelectorAll(".form-control-error");
      for (i = 0; i < invalidControls.length; i += 1) {
        invalidControls[i].classList.remove("form-control-error");
        invalidControls[i].removeAttribute("aria-invalid");
      }

      if (statusBox) {
        statusBox.textContent = "";
        statusBox.className = "form-status";
      }
    }

    function showError(field, message) {
      var errorNode = document.createElement("p");
      errorNode.className = "field-error";
      errorNode.textContent = message;

      field.classList.add("form-control-error");
      field.setAttribute("aria-invalid", "true");
      field.parentNode.appendChild(errorNode);
    }

    function validateForm() {
      var firstInvalid = null;
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      var phoneDigits = phoneInput ? phoneInput.value.replace(/\D/g, "") : "";

      if (nameInput && nameInput.value.trim().length < 2) {
        showError(nameInput, "Please enter your full name.");
        firstInvalid = firstInvalid || nameInput;
      }

      if (phoneInput && phoneDigits.length < 7) {
        showError(phoneInput, "Please enter a valid phone number with at least 7 digits.");
        firstInvalid = firstInvalid || phoneInput;
      }

      if (emailInput && !emailPattern.test(emailInput.value.trim())) {
        showError(emailInput, "Please enter a valid email address.");
        firstInvalid = firstInvalid || emailInput;
      }

      if (serviceSelect && serviceSelect.value === "") {
        showError(serviceSelect, "Please select the service you need help with.");
        firstInvalid = firstInvalid || serviceSelect;
      }

      if (messageInput && messageInput.hasAttribute("required") && messageInput.value.trim().length < 10) {
        showError(messageInput, "Please describe your project or question (at least 10 characters).");
        firstInvalid = firstInvalid || messageInput;
      }

      return firstInvalid;
    }

    function buildConnectLinks() {
      var serviceText = serviceSelect && serviceSelect.selectedIndex > 0
        ? serviceSelect.options[serviceSelect.selectedIndex].text
        : "Digital Marketing";
      var summaryLines = [
        "Hello HK TECQ Team,",
        "Name: " + (nameInput ? nameInput.value.trim() : ""),
        "Phone: " + (phoneInput ? phoneInput.value.trim() : ""),
        "Email: " + (emailInput ? emailInput.value.trim() : "")
      ];

      if (cityInput && cityInput.value.trim()) {
        summaryLines.push("City: " + cityInput.value.trim());
      }

      summaryLines.push("Service: " + serviceText);

      if (messageInput && messageInput.value.trim()) {
        summaryLines.push("Details: " + messageInput.value.trim());
      }

      var bodyText = summaryLines.join("\n");
      var subject = "Consultation Request - " + serviceText;
      var emailUrl = "mailto:rohitkandari148@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(bodyText);
      var waUrl = "https://wa.me/918630207586?text=" + encodeURIComponent(bodyText);

      var actionsWrap = document.createElement("div");
      actionsWrap.className = "connect-actions";

      var waLink = document.createElement("a");
      waLink.className = "btn btn-primary";
      waLink.href = waUrl;
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.textContent = "Send via WhatsApp";

      var emailLink = document.createElement("a");
      emailLink.className = "btn btn-secondary";
      emailLink.href = emailUrl;
      emailLink.textContent = "Send via Email";

      actionsWrap.appendChild(waLink);
      actionsWrap.appendChild(emailLink);
      return actionsWrap;
    }

    form.addEventListener("submit", function (event) {
      clearErrors();

      var firstInvalid = validateForm();
      if (firstInvalid) {
        event.preventDefault();
        if (statusBox) {
          statusBox.textContent = "Please review the highlighted fields below and try again.";
          statusBox.className = "form-status form-status-error";
        }
        firstInvalid.focus();
        return;
      }

      var actionUrl = (form.getAttribute("action") || "").trim();
      if (actionUrl === "" || actionUrl === "#" || actionUrl === "[FORM_ACTION_URL]") {
        event.preventDefault();
        if (statusBox) {
          var actions = buildConnectLinks();
          statusBox.textContent = "Your inquiry details are ready. Connect instantly via WhatsApp, Email, or call 8630207586:";
          statusBox.className = "form-status form-status-success";
          statusBox.appendChild(actions);
        }
        form.reset();
      }
    });
  }

  for (f = 0; f < forms.length; f += 1) {
    setupForm(forms[f]);
  }
})();
