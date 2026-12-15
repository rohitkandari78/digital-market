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
    var submitBtn = form.querySelector('[type="submit"]');
    var defaultSubmitLabel = submitBtn ? submitBtn.textContent : "Send Inquiry";

    if (phoneInput) {
      phoneInput.addEventListener("input", function () {
        var digitsOnly = phoneInput.value.replace(/\D/g, "").slice(0, 10);
        if (phoneInput.value !== digitsOnly) {
          phoneInput.value = digitsOnly;
        }
      });
    }

    function setSubmitting(isSubmitting) {
      if (!submitBtn) {
        return;
      }
      submitBtn.disabled = isSubmitting;
      submitBtn.textContent = isSubmitting ? "Sending Inquiry..." : defaultSubmitLabel;
    }

    function getSelectedServiceLabel() {
      if (serviceSelect && serviceSelect.selectedIndex > 0) {
        return serviceSelect.options[serviceSelect.selectedIndex].text;
      }
      return "Digital Marketing";
    }

    function isUnconfiguredAction(actionUrl) {
      return !actionUrl
        || actionUrl === "#"
        || actionUrl.indexOf("[") !== -1
        || actionUrl.indexOf("YOUR_") !== -1;
    }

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

      var phonePattern = /^[2-9]\d{9}$/;
      var repeatedDigitsPattern = /^(\d)\1{9}$/;

      if (phoneInput && (!phonePattern.test(phoneDigits) || repeatedDigitsPattern.test(phoneDigits))) {
        showError(phoneInput, "Please enter a valid 10-digit phone number.");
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
      var serviceText = getSelectedServiceLabel();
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
      var emailUrl = "mailto:hktecqcooperation6@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(bodyText);
      var waUrl = "https://wa.me/919389962894?text=" + encodeURIComponent(bodyText);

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

    function showStatusMessage(kind, text, actionsNode) {
      if (!statusBox) {
        return;
      }
      statusBox.textContent = text;
      if (kind === "error") {
        statusBox.className = "form-status form-status-error";
      } else {
        statusBox.className = "form-status form-status-success";
      }
      if (actionsNode) {
        statusBox.appendChild(actionsNode);
      }
    }

    function submitToFormspree(actionUrl) {
      var serviceText = getSelectedServiceLabel();
      var senderName = nameInput ? nameInput.value.trim() : "Website Visitor";
      var senderEmail = emailInput ? emailInput.value.trim() : "";
      var fallbackActions = buildConnectLinks();
      var formData = new FormData(form);

      formData.set("service", serviceText);
      formData.set("_subject", "HK TECQ Inquiry - " + serviceText + " (" + senderName + ")");
      if (senderEmail) {
        formData.set("_replyto", senderEmail);
      }
      formData.set("page_url", window.location.href);

      setSubmitting(true);

      fetch(actionUrl, {
        method: "POST",
        body: formData,
        headers: {
          "Accept": "application/json"
        }
      })
        .then(function (response) {
          setSubmitting(false);
          if (response.ok) {
            showStatusMessage(
              "success",
              "Thank you! Your inquiry has been sent. We will respond within one business day."
            );
            form.reset();
            return;
          }

          return response.json().catch(function () {
            return null;
          }).then(function (data) {
            var serverMsg = "Unable to submit your inquiry right now.";
            if (data && Array.isArray(data.errors) && data.errors.length) {
              serverMsg = data.errors.map(function (err) {
                return err.message;
              }).join(" ");
            } else if (data && data.error) {
              serverMsg = data.error;
            }
            showStatusMessage(
              "error",
              serverMsg + " Connect directly via WhatsApp, Email, or call 9389962894:",
              fallbackActions
            );
          });
        })
        .catch(function () {
          setSubmitting(false);
          showStatusMessage(
            "error",
            "Network error while sending inquiry. Please try again or reach us via WhatsApp, Email, or call 9389962894:",
            fallbackActions
          );
        });
    }

    form.addEventListener("submit", function (event) {
      clearErrors();

      var firstInvalid = validateForm();
      if (firstInvalid) {
        event.preventDefault();
        showStatusMessage("error", "Please review the highlighted fields below and try again.");
        firstInvalid.focus();
        return;
      }

      var actionUrl = (form.getAttribute("action") || "").trim();
      if (isUnconfiguredAction(actionUrl)) {
        event.preventDefault();
        showStatusMessage(
          "success",
          "Your inquiry details are ready (paste your Formspree URL in contact.html for automatic email delivery). Or connect via WhatsApp, Email, or call 9389962894:",
          buildConnectLinks()
        );
        form.reset();
        return;
      }

      if (window.fetch && window.FormData) {
        event.preventDefault();
        submitToFormspree(actionUrl);
      }
    });
  }

  for (f = 0; f < forms.length; f += 1) {
    setupForm(forms[f]);
  }
})();
