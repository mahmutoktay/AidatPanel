/* AidatPanel Admin — istemci davranışları: tema, komut paleti, onay diyaloğu, çift gönderim koruması, grafikler. */
(function () {
  "use strict";

  var THEME_KEY = "ap-theme";

  function readTheme() {
    try {
      var t = localStorage.getItem(THEME_KEY);
      return t === "light" || t === "dark" ? t : "system";
    } catch (e) {
      return "system";
    }
  }

  function applyTheme(t) {
    var root = document.documentElement;
    if (t === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", t);
    try {
      if (t === "system") localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, t);
    } catch (e) {}
    document.dispatchEvent(new CustomEvent("ap:theme"));
  }

  var THEME_LABELS = {
    light: "Tema: açık (koyuya geçmek için tıklayın)",
    dark: "Tema: koyu (sistem ayarına geçmek için tıklayın)",
    system: "Tema: sistem ayarı (açığa geçmek için tıklayın)",
  };

  // ---------- Alpine bileşenleri ----------
  document.addEventListener("alpine:init", function () {
    window.Alpine.data("shell", function (pages) {
      return {
        menuOpen: false,
        notifOpen: false,
        userOpen: false,
        paletteOpen: false,
        query: "",
        cursor: 0,
        theme: readTheme(),
        get themeLabel() {
          return THEME_LABELS[this.theme];
        },
        cycleTheme: function () {
          this.theme = this.theme === "light" ? "dark" : this.theme === "dark" ? "system" : "light";
          applyTheme(this.theme);
        },
        openPalette: function () {
          this.paletteOpen = true;
          this.query = "";
          this.cursor = 0;
          var self = this;
          this.$nextTick(function () {
            self.$refs.paletteInput.focus();
          });
        },
        results: function () {
          var q = this.query.trim().toLocaleLowerCase("tr-TR");
          var list = pages.filter(function (p) {
            return !q || p.label.toLocaleLowerCase("tr-TR").indexOf(q) !== -1 || p.group.toLocaleLowerCase("tr-TR").indexOf(q) !== -1;
          });
          if (q.length >= 2) {
            list = list.concat([
              { label: "“" + this.query.trim() + "” için kişi ara", href: "/search?q=" + encodeURIComponent(this.query.trim()), group: "Arama" },
            ]);
          }
          return list;
        },
        move: function (d) {
          var n = this.results().length;
          if (n) this.cursor = (this.cursor + d + n) % n;
        },
        go: function () {
          var item = this.results()[this.cursor];
          if (item) window.location.href = item.href;
        },
        onKey: function (e) {
          if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
            e.preventDefault();
            this.paletteOpen ? (this.paletteOpen = false) : this.openPalette();
          } else if (e.key === "Escape") {
            this.paletteOpen = false;
            this.notifOpen = false;
            this.userOpen = false;
            this.menuOpen = false;
          } else if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) {
            e.preventDefault();
            this.openPalette();
          }
        },
      };
    });

    window.Alpine.data("copyText", function () {
      return {
        copied: false,
        copy: function (text) {
          var self = this;
          navigator.clipboard.writeText(text).then(function () {
            self.copied = true;
            setTimeout(function () {
              self.copied = false;
            }, 2000);
          });
        },
      };
    });
  });

  // ---------- Onay diyaloğu: <form data-confirm="..." [data-confirm-type="KELİME"] [data-confirm-action="Etiket"]> ----------
  var dialog;
  function ensureDialog() {
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.className = "modal";
    dialog.setAttribute("aria-labelledby", "confirm-title");
    dialog.innerHTML =
      '<form method="dialog">' +
      '<div class="modal__head"><h2 class="panel__title" id="confirm-title">Emin misiniz?</h2></div>' +
      '<div class="modal__body"><p class="confirm-text"></p>' +
      '<div class="field confirm-typed" hidden><label for="confirm-input"></label><input class="input" id="confirm-input" autocomplete="off"></div></div>' +
      '<div class="modal__foot"><button class="btn btn--secondary" value="cancel">Vazgeç</button>' +
      '<button class="btn btn--primary confirm-ok" value="ok">Onayla</button></div></form>';
    document.body.appendChild(dialog);
    return dialog;
  }

  function confirmSubmit(form) {
    var d = ensureDialog();
    var typed = form.getAttribute("data-confirm-type");
    var danger = form.hasAttribute("data-confirm-danger");
    d.querySelector(".confirm-text").textContent = form.getAttribute("data-confirm");
    var ok = d.querySelector(".confirm-ok");
    ok.textContent = form.getAttribute("data-confirm-action") || "Onayla";
    ok.className = "btn confirm-ok " + (danger ? "btn--danger" : "btn--primary");
    var wrap = d.querySelector(".confirm-typed");
    var input = d.querySelector("#confirm-input");
    wrap.hidden = !typed;
    input.value = "";
    if (typed) {
      d.querySelector("label[for=confirm-input]").textContent = "Onaylamak için " + typed + " yazın";
      ok.disabled = true;
      input.oninput = function () {
        ok.disabled = input.value.trim().toLocaleUpperCase("tr-TR") !== typed.toLocaleUpperCase("tr-TR");
      };
    } else {
      ok.disabled = false;
    }
    d.onclose = function () {
      if (d.returnValue === "ok") {
        form.dataset.confirmed = "1";
        if (form.requestSubmit) form.requestSubmit(form._apSubmitter || undefined);
        else form.submit();
      }
    };
    d.showModal();
    (typed ? input : ok).focus();
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("button[type=submit], button:not([type])");
    if (btn && btn.form) btn.form._apSubmitter = btn;
  });

  document.addEventListener(
    "submit",
    function (e) {
      var form = e.target;
      if (!(form instanceof HTMLFormElement) || form.method.toLowerCase() === "dialog") return;
      if (form.hasAttribute("data-confirm") && form.dataset.confirmed !== "1") {
        e.preventDefault();
        confirmSubmit(form);
        return;
      }
      if (form.dataset.submitting === "1") {
        e.preventDefault();
        return;
      }
      if (form.method.toLowerCase() === "post") {
        form.dataset.submitting = "1";
        var buttons = form.querySelectorAll("button[type=submit], button:not([type])");
        setTimeout(function () {
          buttons.forEach(function (b) {
            b.disabled = true;
            b.setAttribute("aria-busy", "true");
          });
        }, 0);
      }
    },
    true
  );

  // Sayfa geri tuşuyla önbellekten gelirse gönderim kilidini kaldır.
  window.addEventListener("pageshow", function () {
    document.querySelectorAll("form[data-submitting]").forEach(function (f) {
      delete f.dataset.submitting;
      delete f.dataset.confirmed;
      f.querySelectorAll("button[aria-busy]").forEach(function (b) {
        b.disabled = false;
        b.removeAttribute("aria-busy");
      });
    });
  });

  // ---------- Grafikler: <canvas data-chart="id"> + <script type="application/json" id="id"> ----------
  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  var charts = [];
  var NUM = new Intl.NumberFormat("tr-TR");

  function buildChart(canvas) {
    var spec = JSON.parse(document.getElementById(canvas.getAttribute("data-chart")).textContent);
    var palette = [cssVar("--chart-1"), cssVar("--chart-2"), cssVar("--chart-3"), cssVar("--chart-4")];
    var ink = cssVar("--ink-2");
    var grid = cssVar("--chart-grid");
    var datasets = spec.series.map(function (s, i) {
      var color = palette[i % palette.length];
      return {
        label: s.label,
        data: s.data,
        borderColor: color,
        backgroundColor: spec.type === "bar" ? color : color + "22",
        fill: spec.type !== "bar" && i === 0 && !!spec.fill,
        tension: 0.3,
        pointRadius: 0,
        pointHoverRadius: 4,
        borderWidth: 2,
        borderRadius: spec.type === "bar" ? 3 : 0,
        maxBarThickness: 28,
      };
    });
    return new window.Chart(canvas, {
      type: spec.type || "line",
      data: { labels: spec.labels, datasets: datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? false : { duration: 300 },
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: {
            display: datasets.length > 1,
            position: "bottom",
            labels: { color: ink, boxWidth: 10, boxHeight: 10, usePointStyle: true, font: { family: cssVar("--font-sans"), size: 13 } },
          },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return " " + ctx.dataset.label + ": " + NUM.format(ctx.parsed.y) + (spec.unit || "");
              },
            },
          },
        },
        scales: {
          x: { stacked: !!spec.stacked, grid: { display: false }, ticks: { color: ink, maxRotation: 0, autoSkip: true, maxTicksLimit: 8, font: { size: 12 } } },
          y: {
            stacked: !!spec.stacked,
            beginAtZero: true,
            grid: { color: grid },
            border: { display: false },
            ticks: { color: ink, precision: 0, font: { size: 12 }, callback: function (v) { return NUM.format(v); } },
          },
        },
      },
    });
  }

  function renderCharts() {
    if (!window.Chart) return;
    charts.forEach(function (c) {
      c.destroy();
    });
    charts = [];
    document.querySelectorAll("canvas[data-chart]").forEach(function (canvas) {
      try {
        charts.push(buildChart(canvas));
      } catch (err) {
        console.error("Grafik çizilemedi", err);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", renderCharts);
  document.addEventListener("ap:theme", renderCharts);
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
      if (readTheme() === "system") renderCharts();
    });
  }

  // ---------- TOTP QR: <div class="qr" data-qr="otpauth://..."> ----------
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-qr]").forEach(function (el) {
      if (typeof window.qrcode !== "function") return;
      var qr = window.qrcode(0, "M");
      qr.addData(el.getAttribute("data-qr"));
      qr.make();
      el.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
      var svg = el.querySelector("svg");
      if (svg) {
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", "Doğrulama uygulaması için karekod");
      }
    });
  });

  // ---------- Filtre formları: değişince otomatik gönder (data-autosubmit) ----------
  document.addEventListener("change", function (e) {
    var el = e.target;
    if (el.matches("select, input[type=checkbox]") && el.form && el.form.hasAttribute("data-autosubmit")) el.form.requestSubmit();
  });
})();
