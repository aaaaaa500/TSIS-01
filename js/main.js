// main.js — mobile menu, scroll animations, form validation and delivery.
(function () {
  "use strict";

  // This key is public by design for a client-side Web3Forms integration.
  var WEB3FORMS_ACCESS_KEY = "7a91def7-d036-4755-9384-fb06b6cda773";
  var WEB3FORMS_URL = "https://api.web3forms.com/submit";

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile menu ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      var label = window.I18N_TEXT("common.menu") || "Menu";
      navToggle.setAttribute("aria-label", label);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && siteNav.classList.contains("is-open")) {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768 && siteNav.classList.contains("is-open")) {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Fade-in on scroll ---------- */
  var faders = document.querySelectorAll(".fade-in");
  if (faders.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      for (var i = 0; i < faders.length; i++) {
        faders[i].classList.add("is-visible");
      }
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      faders.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  /* ---------- Current year in the footer ---------- */
  var yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Contact form ---------- */
  var form = document.getElementById("contact-form");
  if (!form) return;

  var nameInput = document.getElementById("cf-name");
  var emailInput = document.getElementById("cf-email");
  var messageInput = document.getElementById("cf-message");
  var botcheckInput = document.getElementById("cf-botcheck");
  var summary = document.getElementById("cf-summary");
  var status = document.getElementById("cf-status");
  var submitButton = document.getElementById("cf-submit");
  var submitted = false;
  var sending = false;
  var touched = {
    name: false,
    email: false,
    message: false
  };
  var statusType = "";

  function dict() {
    return (window.I18N && window.I18N[window.I18N_CURRENT()]) || {};
  }

  function t(key) {
    return dict()[key] || "";
  }

  function validName(value) {
    return value.trim().length >= 2;
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
  }

  function validMessage(value) {
    return value.trim().length >= 10;
  }

  function collectErrors() {
    var errors = {};
    if (!validName(nameInput.value)) errors.name = t("err.name");
    if (!validEmail(emailInput.value)) errors.email = t("err.email");
    if (!validMessage(messageInput.value)) errors.message = t("err.message");
    return errors;
  }

  function renderErrors(errors) {
    var fields = [
      { input: nameInput, key: "name" },
      { input: emailInput, key: "email" },
      { input: messageInput, key: "message" }
    ];
    var firstInvalid = null;
    var visibleErrorCount = 0;

    fields.forEach(function (field) {
      var message = errors[field.key] || "";
      var shouldShow = submitted || touched[field.key];
      var hasError = shouldShow && message !== "";
      var errorBox = document.getElementById("cf-error-" + field.key);

      field.input.setAttribute("aria-invalid", hasError ? "true" : "false");
      if (hasError) {
        field.input.setAttribute("aria-describedby", "cf-error-" + field.key);
        visibleErrorCount += 1;
        if (!firstInvalid) firstInvalid = field.input;
      } else {
        field.input.removeAttribute("aria-describedby");
      }
      if (errorBox) {
        errorBox.textContent = hasError ? message : "";
        errorBox.hidden = !hasError;
      }
    });

    if (summary) {
      summary.hidden = !submitted || visibleErrorCount === 0;
      summary.textContent = summary.hidden ? "" : t("err.summary");
    }
    return firstInvalid;
  }

  function showStatus(type, message) {
    statusType = type;
    if (!status) return;
    status.className = "form-status is-" + type;
    status.textContent = message;
    status.hidden = false;
  }

  function hideStatus() {
    statusType = "";
    if (!status) return;
    status.textContent = "";
    status.className = "form-status";
    status.hidden = true;
  }

  function setSubmitLabel() {
    if (!submitButton) return;
    submitButton.disabled = sending;
    submitButton.textContent = sending ? t("form.sending") : t("form.submit");
  }

  function resetTouched() {
    touched.name = false;
    touched.email = false;
    touched.message = false;
    submitted = false;
    renderErrors({});
  }

  async function sendMessage() {
    sending = true;
    hideStatus();
    setSubmitLabel();

    var payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      message: messageInput.value.trim(),
      subject: "Message from personal website",
      botcheck: botcheckInput.value
    };

    try {
      var response = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error("Web3Forms request failed");
      var result = await response.json();
      if (!result.success) throw new Error("Web3Forms rejected the message");

      form.reset();
      resetTouched();
      showStatus("success", t("form.success"));
    } catch (error) {
      showStatus("error", t("form.failure"));
    } finally {
      sending = false;
      setSubmitLabel();
    }
  }

  window.refreshFormErrors = function () {
    renderErrors(collectErrors());
    if (status && !status.hidden && statusType) {
      status.textContent = t(
        statusType === "success" ? "form.success" : "form.failure"
      );
    }
    setSubmitLabel();
  };

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    submitted = true;
    var errors = collectErrors();
    var firstInvalid = renderErrors(errors);

    if (Object.keys(errors).length > 0) {
      hideStatus();
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (!sending) sendMessage();
  });

  [
    { input: nameInput, key: "name", valid: validName },
    { input: emailInput, key: "email", valid: validEmail },
    { input: messageInput, key: "message", valid: validMessage }
  ].forEach(function (field) {
    field.input.addEventListener("blur", function () {
      touched[field.key] = true;
      renderErrors(collectErrors());
    });
    field.input.addEventListener("input", function () {
      if (touched[field.key] || submitted) {
        renderErrors(collectErrors());
      }
      if (field.valid(field.input.value) && statusType === "error") {
        hideStatus();
      }
    });
  });
})();
