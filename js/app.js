(function () {
  "use strict";

  const { $, $$ } = window.Nova;
  const { setView } = window.Nova.views;

  window.Nova.initI18n();
  window.Nova.initTheme();
  window.Nova.views.refresh();

  $$("#tabs .tab").forEach((tab) => {
    tab.addEventListener("click", () => setView(tab.dataset.view));
  });

  $$("[data-go]").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.go));
  });

  $$(".social").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.add("loading");
      setTimeout(() => {
        btn.classList.remove("loading");
        window.Nova.toast(window.Nova.t("t.social", { p: btn.dataset.p }), "info");
      }, 900);
    });
  });
})();
