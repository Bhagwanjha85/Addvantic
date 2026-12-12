/* Minimal, purposeful client-side behavior only (no flashy animations) */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Mobile Navigation Toggle
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      navToggle.textContent = isOpen ? "CLOSE [X]" : "MENU [=]";
    });
  }

  // 2. Portfolio Category Filter
  var filterButtons = document.querySelectorAll(".filter-btn");
  var portfolioItems = document.querySelectorAll(".portfolio-item");

  if (filterButtons.length > 0 && portfolioItems.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var category = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");

        portfolioItems.forEach(function (item) {
          var itemCat = item.getAttribute("data-category") || "";
          if (category === "all" || itemCat.indexOf(category) !== -1) {
            item.classList.remove("hidden");
          } else {
            item.classList.add("hidden");
          }
        });
      });
    });
  }

  // 3. Contact Form Validation & Clean Confirmation
  var contactForm = document.getElementById("projectInquiryForm");
  var formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var fullName = document.getElementById("fullName").value.trim();
      var email = document.getElementById("email").value.trim();
      var clientType = document.getElementById("clientType").value;
      var solutionType = document.getElementById("solutionType").value;
      var fieldSector = document.getElementById("fieldSector").value;
      var details = document.getElementById("projectDetails").value.trim();

      if (!fullName || !email || !details) {
        formStatus.textContent = "Please fill in your name, email address, and project requirements.";
        formStatus.classList.add("visible");
        return;
      }

      formStatus.innerHTML =
        "<strong>Inquiry Recorded:</strong> Thank you, " +
        escapeHtml(fullName) +
        ". Your request for <strong>" +
        escapeHtml(solutionType) +
        "</strong> (" +
        escapeHtml(fieldSector) +
        " — " +
        escapeHtml(clientType) +
        ") is ready. Connect this form to your email/backend or reach us directly via the email and phone listed on this page.";
      formStatus.classList.add("visible");
      contactForm.reset();
    });
  }
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
