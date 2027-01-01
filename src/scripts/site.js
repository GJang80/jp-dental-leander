// JP Dental of Leander - small enhancements. The site works without this file.
(function () {
  "use strict";

  var LANG = document.documentElement.lang;
  var form = document.getElementById("contact-form");
  // Office contact details come from the form's data attributes (src/data/clinic.json).
  var OFFICE_EMAIL = form ? form.dataset.email : "";
  var OFFICE_PHONE = form ? form.dataset.phone : "";

  var T = LANG === "ko"
    ? {
        openMenu: "메뉴 열기",
        closeMenu: "메뉴 닫기",
        name: "성함을 적어 주세요.",
        emailEmpty: "이메일을 적어 주세요.",
        emailBad: "이메일 주소를 다시 확인해 주세요.",
        phoneEmpty: "전화번호를 적어 주세요.",
        phoneBad: "전화번호 10자리를 모두 적어 주세요.",
        message: "문의 내용을 적어 주세요.",
        send: "보내기",
        sending: "보내는 중…",
        sent: "문의가 접수되었습니다. 곧 연락드리겠습니다.",
        failed: "죄송합니다. 문의가 접수되지 않았습니다. " + OFFICE_PHONE + "로 전화하시거나 " + OFFICE_EMAIL + "로 이메일을 보내 주세요.",
        mailto: "메일 앱이 열리면 그대로 보내 주세요. 열리지 않으면 " + OFFICE_EMAIL + "로 이메일을 보내시거나 " + OFFICE_PHONE + "로 전화해 주세요."
      }
    : LANG === "es"
    ? {
        openMenu: "Abrir menú",
        closeMenu: "Cerrar menú",
        name: "Por favor, ingresa tu nombre completo.",
        emailEmpty: "Por favor, ingresa tu correo electrónico.",
        emailBad: "Por favor, ingresa un correo electrónico válido.",
        phoneEmpty: "Por favor, ingresa tu número de teléfono.",
        phoneBad: "Por favor, ingresa un número de teléfono de 10 dígitos.",
        message: "Por favor, escribe un mensaje.",
        send: "Enviar",
        sending: "Enviando…",
        sent: "Gracias. Tu mensaje fue enviado y nuestro equipo te responderá pronto.",
        failed: "Lo sentimos, no pudimos enviar tu mensaje. Llámanos al " + OFFICE_PHONE + " o escríbenos a " + OFFICE_EMAIL + ".",
        mailto: "Tu aplicación de correo debería abrirse con tu mensaje. Si no se abre, escríbenos a " + OFFICE_EMAIL + " o llámanos al " + OFFICE_PHONE + "."
      }
    : {
        openMenu: "Open menu",
        closeMenu: "Close menu",
        name: "Please enter your full name.",
        emailEmpty: "Please enter your email.",
        emailBad: "Please enter a valid email address.",
        phoneEmpty: "Please enter your phone number.",
        phoneBad: "Please enter a 10-digit phone number.",
        message: "Please enter a message.",
        send: "Send",
        sending: "Sending…",
        sent: "Thank you. Your message was sent and our team will get back to you soon.",
        failed: "Sorry, your message could not be sent. Please call us at " + OFFICE_PHONE + " or email " + OFFICE_EMAIL + ".",
        mailto: "Your email app should now open with your message. If it does not, email us at " + OFFICE_EMAIL + " or call " + OFFICE_PHONE + "."
      };

  // Language menu: close it on a click elsewhere or on Escape.
  (function () {
    var menu = document.querySelector(".lang-menu");
    if (!menu) return;
    document.addEventListener("click", function (e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !menu.open) return;
      menu.open = false;
      menu.querySelector("summary").focus();
    });
  })();

  // Photo strip (About: our space). The visitor scrolls or swipes it; nothing moves by itself.
  // The two arrows, shown for a mouse, move it one photo at a time.
  (function () {
    var reel = document.querySelector("[data-reel]");
    if (!reel) return;
    var track = reel.querySelector(".reel-track");
    var controls = reel.querySelector(".reel-controls");
    var prev = reel.querySelector("[data-reel-prev]");
    var next = reel.querySelector("[data-reel-next]");
    var slides = Array.prototype.slice.call(track.children);
    if (slides.length < 2) return;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)");
    var target = null, settle = null, frame = 0;

    // Where a photo rests: the strip's left inset, in line with the text above it.
    function inset() {
      return parseFloat(getComputedStyle(track).paddingLeft) || 0;
    }

    function nearest() {
      var x = track.scrollLeft + inset(), best = 0, gap = Infinity;
      slides.forEach(function (s, n) {
        var d = Math.abs(s.offsetLeft - x);
        if (d < gap) { gap = d; best = n; }
      });
      return best;
    }

    function step(by) {
      // Quick clicks add up: the next one starts from where the last one is heading.
      var from = target === null ? nearest() : target;
      target = Math.max(0, Math.min(slides.length - 1, from + by));
      track.scrollTo({ left: slides[target].offsetLeft - inset(), behavior: still.matches ? "auto" : "smooth" });
      clearTimeout(settle);
      settle = setTimeout(function () { target = null; }, 700);
    }

    function wire(btn, by) {
      btn.addEventListener("click", function () {
        if (btn.getAttribute("aria-disabled") !== "true") step(by);
      });
    }
    wire(prev, -1);
    wire(next, 1);

    // An arrow fades when there is nothing left in its direction. It stays focusable.
    function update() {
      var max = track.scrollWidth - track.clientWidth;
      prev.setAttribute("aria-disabled", String(track.scrollLeft < 2));
      next.setAttribute("aria-disabled", String(track.scrollLeft > max - 2));
    }
    function queue() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    track.addEventListener("scroll", queue, { passive: true });
    // Photos load as they come near, which changes how far the strip can go.
    if ("ResizeObserver" in window) {
      var ro = new ResizeObserver(queue);
      ro.observe(track);
      slides.forEach(function (s) { ro.observe(s); });
    }

    update();
    controls.hidden = false;
  })();

  // Reveal on scroll. Only blocks still below the screen are tagged, so nothing visible flickers,
  // and without this script (or with reduced motion) every block is simply there.
  (function () {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var groups = [
      ".hour-copy", ".care-card", ".home-svc-card", ".home-price-card", ".home-cta-panel", ".doctor-media", ".doctor-copy",
      ".visit-card", ".faq-intro", ".faq-item", ".story .prose", ".story-media", ".figure-item",
      ".care-cols > *", ".philosophy .container > *", ".reel", ".cta-band .container > *", ".svc-cat", ".svc-row", ".svc-insurance-band .insurance",
      ".visit-type", ".steps li", ".ins-unlisted", ".ins-benefits > div", ".form-panel"
    ];
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        el.classList.add("is-in");
        // Hand the element back to its own styles once it has arrived (hover transitions, sticky positions).
        var wait = 800 + (Number(el.style.getPropertyValue("--reveal-i")) || 0) * 80;
        setTimeout(function () {
          el.removeAttribute("data-reveal");
          el.classList.remove("is-in");
          el.style.removeProperty("--reveal-i");
        }, wait);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    var fold = window.innerHeight;
    document.querySelectorAll(groups.join(",")).forEach(function (el) {
      if (el.closest("[data-reveal]")) return;
      if (el.getBoundingClientRect().top < fold) return;
      // Siblings that share a row arrive one after another.
      var prev = el.previousElementSibling;
      var i = prev && prev.hasAttribute("data-reveal") && Math.abs(prev.getBoundingClientRect().top - el.getBoundingClientRect().top) < 4
        ? (Number(prev.style.getPropertyValue("--reveal-i")) || 0) + 1 : 0;
      if (i) el.style.setProperty("--reveal-i", String(Math.min(i, 5)));
      el.setAttribute("data-reveal", "");
      io.observe(el);
    });
  })();

  // Desktop menu panels open with hover or keyboard focus (CSS). Escape closes the open one.
  (function () {
    var nav = document.querySelector(".primary-nav");
    if (!nav) return;
    function reopen(e) {
      var item = e.currentTarget;
      if (e.type === "focusout" && item.contains(e.relatedTarget)) return;
      item.classList.remove("is-closed");
    }
    Array.prototype.forEach.call(nav.querySelectorAll(".has-sub"), function (item) {
      item.addEventListener("mouseleave", reopen);
      item.addEventListener("focusout", reopen);
      item.addEventListener("focusin", function (e) {
        if (!item.contains(e.relatedTarget)) item.classList.remove("is-closed");
      });
    });
    nav.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var item = e.target.closest(".has-sub");
      if (!item) return;
      item.classList.add("is-closed");
      item.querySelector("a").focus();
    });
    // A chosen item closes its panel, also when it only scrolls the page the visitor is on.
    nav.addEventListener("click", function (e) {
      var link = e.target.closest(".sub-menu a");
      if (!link) return;
      // Blur first: losing focus clears "is-closed", so the class has to go on afterwards.
      link.blur();
      link.closest(".has-sub").classList.add("is-closed");
      link.closest(".has-sub").classList.remove("is-open");
    });

    // Touch has no hover: the first tap on a page name opens its panel, the second follows the link.
    var touchAt = -1e9;
    var wasOpen = false;
    function closeTapped(except) {
      Array.prototype.forEach.call(nav.querySelectorAll(".has-sub.is-open"), function (item) {
        if (item !== except) item.classList.remove("is-open");
      });
    }
    document.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "touch") return;
      touchAt = e.timeStamp;
      var item = e.target.closest(".primary-nav .has-sub");
      wasOpen = !!item && getComputedStyle(item.querySelector(".sub-wrap")).visibility === "visible";
      if (!item) closeTapped(null);
    });
    nav.addEventListener("click", function (e) {
      var top = e.target.closest(".has-sub > a");
      if (!top || wasOpen || e.timeStamp - touchAt > 1000) return;
      e.preventDefault();
      var item = top.parentNode;
      closeTapped(item);
      item.classList.remove("is-closed");
      item.classList.add("is-open");
    });
  })();

  // Phone action bar: on a short screen it would sit on top of the first-screen buttons.
  // It stays out of the way until those buttons have scrolled clear of it.
  (function () {
    var bar = document.querySelector(".action-bar");
    var ctas = document.querySelector("main > section:first-child .hero-ctas");
    if (!bar || !ctas || !("IntersectionObserver" in window)) return;
    var GAP = 12;
    var io;
    function watch() {
      if (io) io.disconnect();
      var h = bar.offsetHeight;
      if (!h) {
        bar.classList.remove("is-away");
        return;
      }
      bar.classList.toggle("is-away", ctas.getBoundingClientRect().bottom > window.innerHeight - h - GAP);
      io = new IntersectionObserver(
        function (entries) {
          var e = entries[entries.length - 1];
          var limit = e.rootBounds ? e.rootBounds.bottom : window.innerHeight - h - GAP;
          bar.classList.toggle("is-away", e.boundingClientRect.bottom > limit);
        },
        { rootMargin: "0px 0px -" + (h + GAP) + "px 0px", threshold: [0, 1] }
      );
      io.observe(ctas);
    }
    watch();
    // The slide is switched on after the first placement, so the bar never slides away on load.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        bar.classList.add("is-ready");
      });
    });
    var wide = window.matchMedia("(min-width: 768px)");
    if (wide.addEventListener) wide.addEventListener("change", watch);
  })();

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");

  var closing = null;

  function setMenu(open) {
    var body = document.body;
    var wasOpen = body.classList.contains("menu-open");
    clearTimeout(closing);
    body.classList.remove("menu-closing");
    body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? T.closeMenu : T.openMenu);
    // Nothing behind the open menu takes keyboard focus.
    Array.prototype.forEach.call(document.querySelectorAll(".skip-link, main, .site-footer"), function (el) {
      el.inert = open;
    });
    if (open) {
      menu.hidden = false;
      return;
    }
    // Closing: the menu stays for a short fade (CSS, "menu-closing"), then is put away.
    if (!wasOpen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      menu.hidden = true;
      return;
    }
    body.classList.add("menu-closing");
    closing = setTimeout(function () {
      body.classList.remove("menu-closing");
      menu.hidden = true;
    }, 180);
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      // The arrow beside a page name unfolds that page's sections; any link closes the menu.
      var fold = e.target.closest(".mm-toggle");
      if (fold) {
        var open = fold.getAttribute("aria-expanded") !== "true";
        fold.setAttribute("aria-expanded", String(open));
        document.getElementById(fold.getAttribute("aria-controls")).classList.toggle("is-open", open);
        return;
      }
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 1140px)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  // Footer year
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  // Contact form
  if (!form) return;

  var status = form.querySelector(".form-status");
  var submit = form.querySelector('button[type="submit"]');

  var checks = {
    name: function (v) {
      return v.trim() ? "" : T.name;
    },
    email: function (v) {
      if (!v.trim()) return T.emailEmpty;
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : T.emailBad;
    },
    phone: function (v) {
      if (!v.trim()) return T.phoneEmpty;
      return v.replace(/\D/g, "").length >= 10 ? "" : T.phoneBad;
    },
    message: function (v) {
      return v.trim() ? "" : T.message;
    }
  };

  function validateField(input) {
    var check = checks[input.name];
    if (!check) return true;
    var msg = check(input.value);
    var err = document.getElementById(input.id + "-error");
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (err) err.textContent = msg;
    return !msg;
  }

  Object.keys(checks).forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener("blur", function () {
      if (input.value) validateField(input);
    });
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") validateField(input);
    });
  });

  function setStatus(state, text) {
    status.dataset.state = state;
    status.textContent = text;
  }

  function mailtoFallback(data) {
    // The office reads these in English regardless of the page language.
    var body = [
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Phone: " + data.get("phone"),
      "Agrees to text messages: " + (data.get("sms_consent") || "not answered"),
      "Page language: " + (LANG === "ko" ? "Korean" : LANG === "es" ? "Spanish" : "English"),
      "",
      data.get("message")
    ].join("\n");
    var href =
      "mailto:" + OFFICE_EMAIL +
      "?subject=" + encodeURIComponent("Website message from " + data.get("name")) +
      "&body=" + encodeURIComponent(body);
    window.location.href = href;
    setStatus("success", T.mailto);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    setStatus("", "");

    var firstInvalid = null;
    Object.keys(checks).forEach(function (name) {
      var input = form.elements[name];
      if (!validateField(input) && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    var data = new FormData(form);
    var endpoint = form.getAttribute("data-endpoint");

    // No form service connected yet: hand the message to the visitor's email app.
    if (!endpoint) {
      mailtoFallback(data);
      return;
    }

    submit.setAttribute("aria-busy", "true");
    submit.querySelector("span").textContent = T.sending;

    fetch(endpoint, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (!res.ok) throw new Error("Request failed: " + res.status);
        form.reset();
        setStatus("success", T.sent);
      })
      .catch(function () {
        setStatus("error", T.failed);
      })
      .finally(function () {
        submit.removeAttribute("aria-busy");
        submit.querySelector("span").textContent = T.send;
      });
  });
})();
