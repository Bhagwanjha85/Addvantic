/* Minimal, clean JavaScript for Viswik */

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

  // 3. Alert & Status Auto-Hide after 15 seconds (latest message only)
  var activeAlertTimer = null;

  function scheduleAlertDismiss(elements, durationMs) {
    if (activeAlertTimer) {
      clearTimeout(activeAlertTimer);
    }
    activeAlertTimer = setTimeout(function () {
      elements.forEach(function (el) {
        if (el) {
          el.style.display = "none";
          el.hidden = true;
          el.classList.remove("visible");
        }
      });
    }, durationMs || 15000);
  }

  var serverAlerts = Array.prototype.slice.call(document.querySelectorAll(".alert-box"));
  if (serverAlerts.length > 1) {
    serverAlerts.slice(0, -1).forEach(function (oldEl) {
      oldEl.style.display = "none";
    });
    serverAlerts = [serverAlerts[serverAlerts.length - 1]];
  }
  if (serverAlerts.length > 0) {
    scheduleAlertDismiss(serverAlerts, 15000);
  }

  function showClientError(box, msg) {
    serverAlerts.forEach(function (el) {
      el.style.display = "none";
    });
    box.textContent = msg;
    box.style.display = "block";
    box.classList.add("visible");
    scheduleAlertDismiss([box], 15000);
  }

  // 4. FormSubmit Enquiry Form (Contact Page) — 150-Word Limit + Flat Green Alert (8s)
  var enquiryForm = document.getElementById("projectInquiryForm");
  var enquiryAlert = document.getElementById("enquiryAlert");
  var enqMessage = document.getElementById("enqMessage");
  var wordCountDisplay = document.getElementById("wordCountDisplay");
  var enquirySubmitBtn = document.getElementById("enquirySubmitBtn");
  var MAX_WORDS = 150;
  var enquiryTimer = null;

  function getWords(text) {
    var trimmed = (text || "").trim();
    return trimmed ? trimmed.split(/\s+/) : [];
  }

  function showEnquiryBanner(msg, isError) {
    if (!enquiryAlert) return;
    if (enquiryTimer) clearTimeout(enquiryTimer);
    enquiryAlert.textContent = msg;
    enquiryAlert.classList.toggle("is-error", !!isError);
    enquiryAlert.hidden = false;
    enquiryAlert.style.display = "block";
    // Show simple flat green/red message for 8 seconds (within 5–10s)
    enquiryTimer = setTimeout(function () {
      enquiryAlert.hidden = true;
      enquiryAlert.style.display = "none";
    }, 8000);
  }

  if (enqMessage && wordCountDisplay) {
    enqMessage.addEventListener("input", function () {
      var words = getWords(enqMessage.value);
      if (words.length > MAX_WORDS) {
        enqMessage.value = words.slice(0, MAX_WORDS).join(" ");
        words = getWords(enqMessage.value);
      }
      wordCountDisplay.textContent = words.length + " / " + MAX_WORDS + " words";
      wordCountDisplay.classList.toggle("limit-hit", words.length >= MAX_WORDS);
    });
  }

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameVal = (document.getElementById("enqName").value || "").trim();
      var emailVal = (document.getElementById("enqEmail").value || "").trim();
      var mobileVal = (document.getElementById("enqMobile").value || "").trim();
      var reqVal = (document.getElementById("enqRequirement").value || "").trim();
      var msgVal = enqMessage ? enqMessage.value.trim() : "";

      if (!nameVal || !emailVal || !mobileVal || !reqVal) {
        showEnquiryBanner("Please fill in your Name, Email, Mobile Number, and Requirements.", true);
        return;
      }

      if (getWords(msgVal).length > MAX_WORDS) {
        showEnquiryBanner("Your message cannot exceed 150 words.", true);
        return;
      }

      if (enquirySubmitBtn) {
        enquirySubmitBtn.disabled = true;
        enquirySubmitBtn.textContent = "Sending...";
      }

      fetch("https://formsubmit.co/ajax/viswiksoftware@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: nameVal,
          email: emailVal,
          mobile: mobileVal,
          requirement: reqVal,
          message: msgVal || "(No additional message)",
          _subject: "New Project Enquiry — Viswik Website",
          _template: "table"
        })
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Submit failed");
          return res.json();
        })
        .then(function () {
          enquiryForm.reset();
          if (wordCountDisplay) {
            wordCountDisplay.textContent = "0 / " + MAX_WORDS + " words";
            wordCountDisplay.classList.remove("limit-hit");
          }
          showEnquiryBanner(
            "Thank you, " + nameVal + "! Your enquiry has been sent successfully. We will contact you shortly.",
            false
          );
        })
        .catch(function () {
          showEnquiryBanner(
            "Could not send right now. Please try again or email viswiksoftware@gmail.com directly.",
            true
          );
        })
        .finally(function () {
          if (enquirySubmitBtn) {
            enquirySubmitBtn.disabled = false;
            enquirySubmitBtn.textContent = "Submit Enquiry";
          }
        });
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
    });
  }

  // 6. Viswik Chatbot Widget (FAQ/Contact Panels, ChatGPT Bar, Mic Wave, Photo/Video/File Upload)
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
    });
  }

  if (closeBtn && popup) {
    closeBtn.addEventListener("click", function () {
      popup.hidden = true;
      if (launcher) launcher.setAttribute("aria-expanded", "false");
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
        appendChatMsg(data.reply || "Please email viswiksoftware@gmail.com for details.", "bot");
      })
      .catch(function () {
        appendChatMsg("Unable to reach assistant right now. Please email viswiksoftware@gmail.com.", "bot");
      });
  }

  document.querySelectorAll(".chat-faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      askViswikBot(btn.getAttribute("data-q"));
    });
  });

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = chatInput.value;
      chatInput.value = "";
      askViswikBot(val);
    });
  }

  function handleFileSelected(inputEl, label) {
    if (inputEl && inputEl.files && inputEl.files[0]) {
      var f = inputEl.files[0];
      if (chatUploadMenu) chatUploadMenu.hidden = true;
      if (chatFileBtn) chatFileBtn.setAttribute("aria-expanded", "false");
      closeTopPanels();
      appendChatMsg("Uploaded " + label + ": " + f.name + " (" + Math.ceil(f.size / 1024) + " KB)", "user");
      appendChatMsg("Received " + f.name + ". Please share your name & email on the Contact page so our team can review it.", "bot");
      inputEl.value = "";
    }
  }

  if (chatFileBtn && chatUploadMenu) {
    chatFileBtn.addEventListener("click", function () {
      var willOpen = chatUploadMenu.hidden;
      chatUploadMenu.hidden = !willOpen;
      chatFileBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  }

  if (uploadPhotoBtn && chatPhotoInput) {
    uploadPhotoBtn.addEventListener("click", function () { chatPhotoInput.click(); });
    chatPhotoInput.addEventListener("change", function () { handleFileSelected(chatPhotoInput, "Photo"); });
  }

  if (uploadVideoBtn && chatVideoInput) {
    uploadVideoBtn.addEventListener("click", function () { chatVideoInput.click(); });
    chatVideoInput.addEventListener("change", function () { handleFileSelected(chatVideoInput, "Video"); });
  }

  if (uploadDocBtn && chatDocInput) {
    uploadDocBtn.addEventListener("click", function () { chatDocInput.click(); });
    chatDocInput.addEventListener("change", function () { handleFileSelected(chatDocInput, "File"); });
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
        try { activeRecognition.stop(); } catch (err) {}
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
      activeRecognition.interimResults = true;
      activeRecognition.onresult = function (evt) {
        var transcript = "";
        for (var i = 0; i < evt.results.length; i++) {
          transcript += evt.results[i][0].transcript;
        }
        chatInput.value = transcript;
      };
      activeRecognition.onend = function () {
        stopMic();
      };
      activeRecognition.onerror = function () {
        stopMic();
      };
      activeRecognition.start();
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
        });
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

    if (nextBtn) nextBtn.addEventListener("click", function () { stopAuto(); slideNext(); startAuto(); });
    if (prevBtn) prevBtn.addEventListener("click", function () { stopAuto(); slidePrev(); startAuto(); });
    viewport.addEventListener("mouseenter", stopAuto);
    viewport.addEventListener("mouseleave", startAuto);

    startAuto();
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

  // 9. Dynamic QR Code Theme Rotation (Changes every 10 seconds)
  var qrShells = document.querySelectorAll(".js-dynamic-qr");
  if (qrShells.length > 0) {
    var qrThemes = [
      { fg: "0B1730", bg: "FFFFFF", border: "#2563EB" },
      { fg: "2563EB", bg: "FFFFFF", border: "#0B1730" },
      { fg: "0284C7", bg: "F8FAFC", border: "#38BDF8" },
      { fg: "1E293B", bg: "EFF6FF", border: "#2563EB" },
      { fg: "0F172A", bg: "FFFFFF", border: "#0284C7" }
    ];
    var qrIdx = 0;
    var targetUrl = (window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost")
      ? "https://viswik.onrender.com/contact/"
      : (window.location.origin + "/contact/");

    function applyQrTheme() {
      var theme = qrThemes[qrIdx % qrThemes.length];
      qrShells.forEach(function (shell) {
        var size = shell.getAttribute("data-size") || "200";
        var img = shell.querySelector(".qr-img");
        shell.style.borderColor = theme.border;
        shell.style.backgroundColor = "#" + theme.bg;
        if (img) {
          img.src =
            "https://api.qrserver.com/v1/create-qr-code/?size=" + size + "x" + size +
            "&ecc=H&color=" + theme.fg + "&bgcolor=" + theme.bg +
            "&data=" + encodeURIComponent(targetUrl);
        }
      });
      qrIdx++;
    }

    applyQrTheme();
    setInterval(applyQrTheme, 10000);
  }
});
