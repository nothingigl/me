/* ============================================================
   nothing_iql (IQL) — Minimal JS
   Live clock, Dark/Light toggle, Horizontal expand-and-push strips
   ============================================================ */

(function () {
  /* 1. Live Clock (Asia/Almaty) */
  var dayEl = document.getElementById("clockDay");
  var timeEl = document.getElementById("clockTime");

  function updateClock() {
    if (!dayEl || !timeEl) return;
    try {
      var now = new Date();
      var day = new Intl.DateTimeFormat("ru-RU", { weekday: "long", timeZone: "Asia/Almaty" }).format(now);
      var time = new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Almaty" }).format(now);
      dayEl.textContent = day.toUpperCase();
      timeEl.textContent = time;
    } catch (e) {
      timeEl.textContent = new Date().toTimeString().slice(0, 5);
    }
  }
  updateClock();
  setInterval(updateClock, 20000);

  /* 2. Dark / Light Theme Toggle */
  var themeBtn = document.getElementById("themeToggle");
  var themeIcon = document.getElementById("themeIcon");
  var themeText = document.getElementById("themeText");

  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function renderTheme(theme) {
    if (themeIcon) {
      if (theme === "dark") {
        themeIcon.innerHTML =
          '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>';
      } else {
        themeIcon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
      }
    }
    if (themeText) themeText.textContent = theme === "dark" ? "Светлая" : "Тёмная";
  }

  renderTheme(getTheme());
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = getTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("iql-theme", next); } catch (e) {}
      renderTheme(next);
    });
  }

  /* 3. Horizontal Expand-and-Push-Aside Strips (Hover + Click + Keyboard) */
  document.querySelectorAll("[data-strip]").forEach(function (strip) {
    var panels = strip.querySelectorAll("[data-panel]");
    var lockedPanel = null;

    function setActive(target) {
      if (!target) {
        strip.classList.remove("has-active");
        panels.forEach(function (p) {
          p.classList.remove("is-active");
          p.setAttribute("aria-expanded", "false");
        });
        return;
      }

      strip.classList.add("has-active");
      panels.forEach(function (p) {
        var isMatch = p === target;
        p.classList.toggle("is-active", isMatch);
        p.setAttribute("aria-expanded", String(isMatch));
      });
    }

    panels.forEach(function (panel) {
      // Hover expands immediately and pushes siblings aside
      panel.addEventListener("mouseenter", function () {
        setActive(panel);
      });

      // Click locks/unlocks selection (great for touch & desktop click)
      panel.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        if (lockedPanel === panel) {
          lockedPanel = null;
          setActive(null);
        } else {
          lockedPanel = panel;
          setActive(panel);
        }
      });

      // Keyboard activation
      panel.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target.closest("a")) return;
          e.preventDefault();
          panel.click();
        }
      });
    });

    strip.addEventListener("mouseleave", function () {
      setActive(lockedPanel);
    });
  });
})();
