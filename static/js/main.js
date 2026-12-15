/* Minimal, purposeful JavaScript for Viswik (no flashy animations) */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Mobile Navigation Toggle (3-Dash Hamburger <-> Cross Icon)
  var navToggle = document.getElementById("navToggle");
  var navZone = document.getElementById("navZone");

  if (navToggle && navZone) {
    var hamIcon = navToggle.querySelector(".icon-hamburger");
    var closeIcon = navToggle.querySelector(".icon-close");

    navToggle.addEventListener("click", function () {
      var isOpen = navZone.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (hamIcon) hamIcon.hidden = isOpen;
      if (closeIcon) closeIcon.hidden = !isOpen;
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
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
          // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
        btn.classList.add("active");

        portfolioItems.forEach(function (item) {
          var itemCat = item.getAttribute("data-category") || "";
          if (category === "all" || itemCat.indexOf(category) !== -1) {
            item.classList.remove("hidden");
          } else {
            item.classList.add("hidden");
          }
          // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
        // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  // 3. Alert & Status Auto-Hide after 15 seconds (latest message only)
  var activeAlertTimer = null;

  function scheduleAlertDismiss(elements) {
    if (activeAlertTimer) {
      clearTimeout(activeAlertTimer);
    }
    activeAlertTimer = setTimeout(function () {
      elements.forEach(function (el) {
        if (el) {
          el.style.display = "none";
          el.classList.remove("visible");
        }
        // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
    }, 15000);
  }

  var serverAlerts = Array.prototype.slice.call(document.querySelectorAll(".alert-box"));
  if (serverAlerts.length > 1) {
    // Keep only the latest server alert visible
    serverAlerts.slice(0, -1).forEach(function (oldEl) {
      oldEl.style.display = "none";
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
    serverAlerts = [serverAlerts[serverAlerts.length - 1]];
  }
  if (serverAlerts.length > 0) {
    scheduleAlertDismiss(serverAlerts);
  }

  function showClientError(box, msg) {
    serverAlerts.forEach(function (el) {
      el.style.display = "none";
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
    box.textContent = msg;
    box.style.display = "block";
    box.classList.add("visible");
    scheduleAlertDismiss([box]);
  }

  // 4. Client-side Guard before Django POST (Contact page)
  var contactForm = document.getElementById("projectInquiryForm");
  var clientErrorBox = document.getElementById("clientValidationMsg");

  if (contactForm && clientErrorBox) {
    contactForm.addEventListener("submit", function (event) {
      var fullName = document.getElementById("fullName");
      var email = document.getElementById("email");
      var details = document.getElementById("projectDetails");

      var nameVal = fullName ? fullName.value.trim() : "";
      var emailVal = email ? email.value.trim() : "";
      var detailsVal = details ? details.value.trim() : "";

      if (!nameVal || !emailVal || !detailsVal) {
        event.preventDefault();
        showClientError(
          clientErrorBox,
          "Please fill in your name, email address, and project details before submitting."
        );
      }
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  // 5. Client-side Guard for Home Hero Quick Form
  var homeQuickForm = document.getElementById("homeQuickForm");
  var homeClientError = document.getElementById("homeClientValidation");

  if (homeQuickForm && homeClientError) {
    homeQuickForm.addEventListener("submit", function (event) {
      var nameEl = document.getElementById("homeFullName");
      var emailEl = document.getElementById("homeEmail");
      var phoneEl = document.getElementById("homePhone");

      var n = nameEl ? nameEl.value.trim() : "";
      var e = emailEl ? emailEl.value.trim() : "";
      var p = phoneEl ? phoneEl.value.trim() : "";

      if (!n || !e || !p) {
        event.preventDefault();
        showClientError(
          homeClientError,
          "Please enter your Name, Email, and Mobile Number."
        );
      }
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  // 6. Viswik Chatbot Widget (FAQ/Contact Full-Area Dropdowns, Search, Mic, File Upload)
  var launcher = document.getElementById("chatbotLauncher");
  var popup = document.getElementById("viswikChatbot");
  var closeBtn = document.getElementById("chatCloseBtn");
  var faqBtn = document.getElementById("chatFaqBtn");
  var contactBtn = document.getElementById("chatContactBtn");
  var faqPanel = document.getElementById("chatFaqPanel");
  var contactPanel = document.getElementById("chatContactPanel");
  var chatMessages = document.getElementById("chatMessages");
  var chatForm = document.getElementById("chatInputForm");
  var chatInput = document.getElementById("chatSearchInput");
  var chatFileBtn = document.getElementById("chatFileBtn");
  var chatUploadMenu = document.getElementById("chatUploadMenu");
  var uploadPhotoBtn = document.getElementById("uploadPhotoBtn");
  var uploadVideoBtn = document.getElementById("uploadVideoBtn");
  var uploadDocBtn = document.getElementById("uploadDocBtn");
  var chatPhotoInput = document.getElementById("chatPhotoInput");
  var chatVideoInput = document.getElementById("chatVideoInput");
  var chatDocInput = document.getElementById("chatDocInput");
  var chatMicBtn = document.getElementById("chatMicBtn");
  var micWaveBar = document.getElementById("micWaveBar");

  function appendChatMsg(text, sender) {
    if (!chatMessages) return;
    var div = document.createElement("div");
    div.className = "chat-msg " + (sender === "user" ? "chat-user" : "chat-bot");
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function closeTopPanels() {
    if (faqPanel) faqPanel.hidden = true;
    if (contactPanel) contactPanel.hidden = true;
    if (faqBtn) {
      faqBtn.classList.remove("active");
      faqBtn.setAttribute("aria-expanded", "false");
    }
    if (contactBtn) {
      contactBtn.classList.remove("active");
      contactBtn.setAttribute("aria-expanded", "false");
    }
    if (chatMessages) chatMessages.style.display = "flex";
  }

  if (launcher && popup) {
    launcher.addEventListener("click", function () {
      var isHidden = popup.hidden;
      popup.hidden = !isHidden;
      launcher.setAttribute("aria-expanded", isHidden ? "true" : "false");
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  if (closeBtn && popup) {
    closeBtn.addEventListener("click", function () {
      popup.hidden = true;
      if (launcher) launcher.setAttribute("aria-expanded", "false");
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  if (faqBtn && faqPanel) {
    faqBtn.addEventListener("click", function () {
      var willOpen = faqPanel.hidden;
      closeTopPanels();
      if (willOpen) {
        faqPanel.hidden = false;
        faqBtn.classList.add("active");
        faqBtn.setAttribute("aria-expanded", "true");
        if (chatMessages) chatMessages.style.display = "none";
      }
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  if (contactBtn && contactPanel) {
    contactBtn.addEventListener("click", function () {
      var willOpen = contactPanel.hidden;
      closeTopPanels();
      if (willOpen) {
        contactPanel.hidden = false;
        contactBtn.classList.add("active");
        contactBtn.setAttribute("aria-expanded", "true");
        if (chatMessages) chatMessages.style.display = "none";
      }
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  function askViswikBot(question) {
    var q = (question || "").trim();
    if (!q) return;
    closeTopPanels();
    appendChatMsg(q, "user");

    var csrfInput = chatForm ? chatForm.querySelector("input[name='csrfmiddlewaretoken']") : null;
    var csrfToken = csrfInput ? csrfInput.value : "";

    fetch("/api/chatbot/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken
      },
      body: JSON.stringify({ question: q })
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        appendChatMsg(data.reply || "Please contact contact@viswik.in for details.", "bot");
      })
      .catch(function () {
        appendChatMsg("Unable to reach assistant right now. Please email contact@viswik.in.", "bot");
        // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  document.querySelectorAll(".chat-faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      askViswikBot(btn.getAttribute("data-q"));
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
    // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = chatInput.value;
      chatInput.value = "";
      askViswikBot(val);
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  function handleFileSelected(inputEl, label) {
    if (inputEl && inputEl.files && inputEl.files[0]) {
      var f = inputEl.files[0];
      if (chatUploadMenu) chatUploadMenu.hidden = true;
      if (chatFileBtn) chatFileBtn.setAttribute("aria-expanded", "false");
      closeTopPanels();
      appendChatMsg("Uploaded " + label + ": " + f.name + " (" + Math.ceil(f.size / 1024) + " KB)", "user");
      appendChatMsg("Received " + f.name + ". Please share your name & email on the Contact page or here so our team can review it.", "bot");
      inputEl.value = "";
    }
  }

  if (chatFileBtn && chatUploadMenu) {
    chatFileBtn.addEventListener("click", function () {
      var willOpen = chatUploadMenu.hidden;
      chatUploadMenu.hidden = !willOpen;
      chatFileBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  if (uploadPhotoBtn && chatPhotoInput) {
    uploadPhotoBtn.addEventListener("click", function () { chatPhotoInput.click();   // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
    chatPhotoInput.addEventListener("change", function () { handleFileSelected(chatPhotoInput, "Photo");   // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  if (uploadVideoBtn && chatVideoInput) {
    uploadVideoBtn.addEventListener("click", function () { chatVideoInput.click();   // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
    chatVideoInput.addEventListener("change", function () { handleFileSelected(chatVideoInput, "Video");   // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  if (uploadDocBtn && chatDocInput) {
    uploadDocBtn.addEventListener("click", function () {
      chatDocInput.click();
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
    chatDocInput.addEventListener("change", function () {
      handleFileSelected(chatDocInput, "File");
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  if (chatMicBtn && chatInput) {
    var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    var activeRecognition = null;
    var isMicOpen = false;

    function stopMic() {
      isMicOpen = false;
      chatMicBtn.classList.remove("listening");
      chatMicBtn.setAttribute("aria-pressed", "false");
      if (micWaveBar) micWaveBar.hidden = true;
      if (activeRecognition) {
        try { activeRecognition.stop(); } catch (e) {}
        activeRecognition = null;
      }
    }

    chatMicBtn.addEventListener("click", function () {
      if (!SpeechRecognition) {
        closeTopPanels();
        appendChatMsg("Voice input is not supported in this browser. Please type your question.", "bot");
        return;
      }

      if (isMicOpen) {
        stopMic();
        return;
      }

      isMicOpen = true;
      chatMicBtn.classList.add("listening");
      chatMicBtn.setAttribute("aria-pressed", "true");
      if (micWaveBar) micWaveBar.hidden = false;

      activeRecognition = new SpeechRecognition();
      activeRecognition.lang = "en-IN";
      activeRecognition.onresult = function (evt) {
        var transcript = evt.results[0][0].transcript;
        chatInput.value = transcript;
        stopMic();
        askViswikBot(transcript);
      };
      activeRecognition.onend = function () {
        stopMic();
      };
      activeRecognition.onerror = function () {
        stopMic();
      };
      activeRecognition.start();
      // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  }

  // 7. Infinite-Loop Testimonial Carousel (4 visible on desktop, auto + left/right arrows)
  document.querySelectorAll(".hc-carousel-viewport").forEach(function (viewport) {
    var section = viewport.closest("section");
    var track = viewport.querySelector(".hc-carousel-track");
    var prevBtn = section ? section.querySelector(".hc-prev") : null;
    var nextBtn = section ? section.querySelector(".hc-next") : null;
    if (!track || track.children.length === 0) return;

    var isAnimating = false;
    var autoTimer = null;

    function getStepWidth() {
      var first = track.children[0];
      return first ? first.getBoundingClientRect().width + 20 : 280;
    }

    function slideNext() {
      if (isAnimating) return;
      isAnimating = true;
      var step = getStepWidth();
      track.style.transition = "transform 0.35s ease";
      track.style.transform = "translateX(-" + step + "px)";
      setTimeout(function () {
        track.style.transition = "none";
        track.appendChild(track.firstElementChild);
        track.style.transform = "translateX(0)";
        isAnimating = false;
      }, 360);
    }

    function slidePrev() {
      if (isAnimating) return;
      isAnimating = true;
      var step = getStepWidth();
      track.style.transition = "none";
      track.insertBefore(track.lastElementChild, track.firstElementChild);
      track.style.transform = "translateX(-" + step + "px)";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          track.style.transition = "transform 0.35s ease";
          track.style.transform = "translateX(0)";
          setTimeout(function () {
            isAnimating = false;
          }, 360);
          // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
        // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
    }

    function startAuto() {
      stopAuto();
      autoTimer = setInterval(slideNext, 4000);
    }

    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    if (nextBtn) nextBtn.addEventListener("click", function () { stopAuto(); slideNext(); startAuto();   // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
    if (prevBtn) prevBtn.addEventListener("click", function () { stopAuto(); slidePrev(); startAuto();   // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
    viewport.addEventListener("mouseenter", stopAuto);
    viewport.addEventListener("mouseleave", startAuto);

    startAuto();
    // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
  // 8. Multi-Media Sliders (Left/Right Arrows for multiple uploaded images/videos)
  document.querySelectorAll(".media-slider").forEach(function (slider) {
    var slides = slider.querySelectorAll(".media-slide");
    var prev = slider.querySelector(".media-arrow-prev");
    var next = slider.querySelector(".media-arrow-next");
    if (slides.length <= 1) return;
    var idx = 0;

    function showSlide(n) {
      slides[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
    }

    if (prev) prev.addEventListener("click", function () { showSlide(idx - 1); });
    if (next) next.addEventListener("click", function () { showSlide(idx + 1); });
  });

  // 9. Pixel-Perfect Zig-Zag Wave Connector on Process Page
  function alignZigzagWave() {
    var wrap = document.querySelector(".zigzag-wrap");
    var svg = document.querySelector(".zigzag-wave");
    if (!wrap || !svg) return;
    var circles = wrap.querySelectorAll(".zz-circle");
    var path = svg.querySelector("path");
    if (circles.length < 2 || !path) return;

    var wrapRect = wrap.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.style.height = wrapRect.height + "px";
    svg.style.top = "0";
    svg.style.transform = "none";

    var pts = [];
    circles.forEach(function (c) {
      var r = c.getBoundingClientRect();
      pts.push({
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      });
    });

    var d = "M " + pts[0].x + " " + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var cx = (p1.x + p2.x) / 2;
      d += " C " + cx + " " + p1.y + ", " + cx + " " + p2.y + ", " + p2.x + " " + p2.y;
    }
    path.setAttribute("d", d);
  }

  alignZigzagWave();
  window.addEventListener("resize", alignZigzagWave);
});
