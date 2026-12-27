/* ==========================================================================
   main.js — theme, language, navigation, reveal-on-scroll, table sorting
   and the contact-form validation. Plain JavaScript, no libraries.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;

  function param(name) {
    try { return new URLSearchParams(window.location.search).get(name); } catch (e) { return null; }
  }
  var STORE_THEME = "fcit.theme";
  var STORE_LANG = "fcit.lang";

  /* ---------------------------------------------------------------- theme */
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      btn.setAttribute("aria-label", theme === "dark" ? btn.dataset.labelLight : btn.dataset.labelDark);
    }
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(STORE_THEME); } catch (e) {}
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var forced = param("theme");
    applyTheme(forced === "dark" || forced === "light" ? forced : (saved || (prefersDark ? "dark" : "light")));

    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try { localStorage.setItem(STORE_THEME, next); } catch (e) {}
      });
    }
  }

  /* ------------------------------------------------------------- language */
  var TEXT_ATTRS = ["placeholder", "aria-label", "title", "alt"];

  function collectI18n() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-en]"), function (el) {
      el.setAttribute("data-ar", el.textContent);
    });
    TEXT_ATTRS.forEach(function (attr) {
      Array.prototype.forEach.call(document.querySelectorAll("[data-en-" + attr + "]"), function (el) {
        el.setAttribute("data-ar-" + attr, el.getAttribute(attr) || "");
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-en-ok-text]"), function (el) {
      el.setAttribute("data-ar-ok-text", el.getAttribute("data-ok-text") || "");
      el.setAttribute("data-ar-error-text", el.getAttribute("data-error-text") || "");
    });
  }

  function applyLang(lang) {
    var isAr = lang !== "en";
    root.setAttribute("lang", isAr ? "ar" : "en");
    root.setAttribute("dir", isAr ? "rtl" : "ltr");

    Array.prototype.forEach.call(document.querySelectorAll("[data-en]"), function (el) {
      el.textContent = isAr ? el.getAttribute("data-ar") : el.getAttribute("data-en");
    });

    TEXT_ATTRS.forEach(function (attr) {
      Array.prototype.forEach.call(document.querySelectorAll("[data-en-" + attr + "]"), function (el) {
        el.setAttribute(attr, isAr ? (el.getAttribute("data-ar-" + attr) || "") : el.getAttribute("data-en-" + attr));
      });
    });

    var titleAr = document.body.getAttribute("data-title-ar");
    var titleEn = document.body.getAttribute("data-title-en");
    if (titleAr && titleEn) document.title = isAr ? titleAr : titleEn;

    var btn = document.querySelector("[data-lang-toggle]");
    if (btn) {
      btn.textContent = isAr ? "EN" : "AR";
      btn.setAttribute("aria-label", isAr ? "Switch to English" : "التبديل إلى العربية");
      btn.setAttribute("lang", isAr ? "en" : "ar");
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-en-ok-text]"), function (el) {
      el.setAttribute("data-ok-text", isAr ? el.getAttribute("data-ar-ok-text") : el.getAttribute("data-en-ok-text"));
      el.setAttribute("data-error-text", isAr ? el.getAttribute("data-ar-error-text") : el.getAttribute("data-en-error-text"));
    });

    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: isAr ? "ar" : "en" } }));
  }

  function initLang() {
    collectI18n();
    var saved = null;
    try { saved = localStorage.getItem(STORE_LANG); } catch (e) {}
    var forced = param("lang");
    applyLang(forced === "en" || forced === "ar" ? forced : (saved === "en" ? "en" : "ar"));

    var btn = document.querySelector("[data-lang-toggle]");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("lang") === "ar" ? "en" : "ar";
        applyLang(next);
        try { localStorage.setItem(STORE_LANG, next); } catch (e) {}
      });
    }
  }

  /* ------------------------------------------------------------ navigation */
  function initNav() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector("[data-nav-toggle]");
    var nav = document.querySelector(".nav");

    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-stuck", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.addEventListener("click", function (e) {
        if (e.target.tagName === "A") {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  /* -------------------------------------------------------- reveal on scroll */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    /* ?reveal=off keeps every block visible — used for printing and for
       full-page screenshots, where nothing scrolls into view. */
    if (param("reveal") === "off") {
      Array.prototype.forEach.call(items, function (el) {
        el.style.transition = "none";
        el.classList.add("is-in");
      });
      return;
    }

    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(items, function (el) {
        el.style.transition = "none";
        el.classList.add("is-in");
      });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = parseInt(el.dataset.delay || "0", 10);
          setTimeout(function () { el.classList.add("is-in"); }, delay);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }

  /* --------------------------------------------------------- table sorting */
  function cellValue(row, index) {
    var cell = row.children[index];
    if (!cell) return "";
    var raw = cell.getAttribute("data-sort");
    if (raw !== null) return raw;
    return (cell.textContent || "").trim();
  }

  function initSorting() {
    Array.prototype.forEach.call(document.querySelectorAll("table[data-sortable]"), function (table) {
      var body = table.tBodies[0];
      if (!body) return;

      Array.prototype.forEach.call(table.querySelectorAll("thead th"), function (th, index) {
        if (th.dataset.nosort !== undefined) return;
        th.setAttribute("role", "button");
        th.setAttribute("tabindex", "0");
        th.setAttribute("aria-sort", "none");

        var run = function () {
          var asc = th.getAttribute("aria-sort") !== "ascending";
          Array.prototype.forEach.call(table.querySelectorAll("thead th"), function (other) {
            other.setAttribute("aria-sort", "none");
          });
          th.setAttribute("aria-sort", asc ? "ascending" : "descending");

          var rows = Array.prototype.slice.call(body.rows);
          rows.sort(function (a, b) {
            var av = cellValue(a, index);
            var bv = cellValue(b, index);
            var an = parseFloat(av);
            var bn = parseFloat(bv);
            var cmp;
            if (!isNaN(an) && !isNaN(bn) && /^-?\d/.test(av) && /^-?\d/.test(bv)) {
              cmp = an - bn;
            } else {
              cmp = av.localeCompare(bv, root.getAttribute("lang") === "ar" ? "ar" : "en");
            }
            return asc ? cmp : -cmp;
          });
          rows.forEach(function (row) { body.appendChild(row); });
        };

        th.addEventListener("click", run);
        th.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); run(); }
        });
      });
    });
  }

  /* ------------------------------------------------------- form validation */
  function initForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;

    var status = form.querySelector(".form-status");
    var rules = {
      name: function (v) {
        if (!v.trim()) return "من فضلك اكتب الاسم بالكامل";
        if (v.trim().length < 3) return "الاسم قصير جدًا";
        return "";
      },
      email: function (v) {
        if (!v.trim()) return "من فضلك اكتب البريد الإلكتروني";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return "صيغة البريد غير صحيحة";
        return "";
      },
      phone: function (v) {
        if (!v.trim()) return "من فضلك اكتب رقم الموبايل";
        if (!/^(\+?20)?0?1[0125][0-9]{8}$/.test(v.replace(/[\s-]/g, ""))) return "رقم غير صحيح، مثال: 01012345678";
        return "";
      },
      program: function (v) { return v ? "" : "اختر البرنامج"; },
      message: function (v) {
        if (!v.trim()) return "اكتب رسالتك";
        if (v.trim().length < 10) return "الرسالة قصيرة، اكتب 10 أحرف على الأقل";
        return "";
      }
    };

    function fieldOf(input) { return input.closest(".field"); }

    function validateField(input) {
      var rule = rules[input.name];
      var wrap = fieldOf(input);
      var errorBox = wrap ? wrap.querySelector(".error") : null;
      var message = rule ? rule(input.value) : "";
      if (wrap) wrap.classList.toggle("is-invalid", !!message);
      if (errorBox) errorBox.textContent = message;
      input.setAttribute("aria-invalid", message ? "true" : "false");
      return !message;
    }

    Array.prototype.forEach.call(form.querySelectorAll("input[name], select[name], textarea[name]"), function (input) {
      if (rules[input.name]) {
        input.addEventListener("blur", function () { validateField(input); });
        input.addEventListener("input", function () {
          var wrap = fieldOf(input);
          if (wrap && wrap.classList.contains("is-invalid")) validateField(input);
        });
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var firstBad = null;

      Array.prototype.forEach.call(form.querySelectorAll("input[name], select[name], textarea[name]"), function (input) {
        if (!rules[input.name]) return;
        var valid = validateField(input);
        if (!valid && !firstBad) firstBad = input;
        ok = ok && valid;
      });

      var level = form.querySelector('input[name="level"]:checked');
      var levelError = form.querySelector("[data-level-error]");
      if (!level) {
        ok = false;
        if (levelError) levelError.style.display = "block";
        if (!firstBad) firstBad = form.querySelector('input[name="level"]');
      } else if (levelError) {
        levelError.style.display = "none";
      }

      var terms = form.querySelector('input[name="terms"]');
      var termsError = form.querySelector("[data-terms-error]");
      if (terms && !terms.checked) {
        ok = false;
        if (termsError) termsError.style.display = "block";
        if (!firstBad) firstBad = terms;
      } else if (termsError) {
        termsError.style.display = "none";
      }

      if (!ok) {
        status.className = "form-status is-err";
        status.textContent = status.dataset.errorText || "راجع الحقول المعلّمة بالأحمر.";
        if (firstBad) firstBad.focus();
        return;
      }

      status.className = "form-status is-ok";
      status.textContent = status.dataset.okText || "تم إرسال الرسالة، هنرد عليك في أقرب وقت.";
      form.reset();
      Array.prototype.forEach.call(form.querySelectorAll(".is-invalid"), function (el) {
        el.classList.remove("is-invalid");
      });
      status.setAttribute("tabindex", "-1");
      status.focus();
    });

    var reset = form.querySelector('button[type="reset"]');
    if (reset) {
      reset.addEventListener("click", function () {
        status.className = "form-status";
        status.textContent = "";
        Array.prototype.forEach.call(form.querySelectorAll(".is-invalid"), function (el) {
          el.classList.remove("is-invalid");
        });
        if (form.querySelector("[data-level-error]")) form.querySelector("[data-level-error]").style.display = "none";
        if (form.querySelector("[data-terms-error]")) form.querySelector("[data-terms-error]").style.display = "none";
      });
    }
  }

  /* ------------------------------------------------------------------ init */
  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initLang();
    initNav();
    initReveal();
    initSorting();
    initForm();
  });
})();
