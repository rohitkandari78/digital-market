(function () {
  var form = document.getElementById("contact-form");

  if (!form) {
    return;
  }

  var statusBox = document.getElementById("form-status");
  var nameInput = document.getElementById("contact-name");
  var phoneInput = document.getElementById("contact-phone");
  var emailInput = document.getElementById("contact-email");
  var serviceSelect = document.getElementById("contact-service");
  var messageInput = document.getElementById("contact-message");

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
    var phoneDigits = phoneInput.value.replace(/\D/g, "");

    if (nameInput.value.trim().length < 2) {
      showError(nameInput, "Please enter your full name.");
      firstInvalid = firstInvalid || nameInput;
    }

    if (phoneDigits.length < 7) {
      showError(phoneInput, "Please enter a valid phone number with at least 7 digits.");
      firstInvalid = firstInvalid || phoneInput;
    }

    if (!emailPattern.test(emailInput.value.trim())) {
      showError(emailInput, "Please enter a valid email address.");
      firstInvalid = firstInvalid || emailInput;
    }

    if (serviceSelect.value === "") {
      showError(serviceSelect, "Please select the service you need help with.");
      firstInvalid = firstInvalid || serviceSelect;
    }

    if (messageInput.value.trim().length < 10) {
      showError(messageInput, "Please describe your project or question (at least 10 characters).");
      firstInvalid = firstInvalid || messageInput;
    }

    return firstInvalid;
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
        statusBox.textContent = "Thank you. Your inquiry passed validation. Connect a form endpoint in contact.html to receive live email submissions.";
        statusBox.className = "form-status form-status-success";
      }
      form.reset();
    }
  });
})();
