(function () {
  "use strict";

  const { $ } = window.Nova;
  const { setView } = window.Nova.views;

  window.Nova.initTheme();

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
        window.Nova.toast(btn.dataset.p + " ile giriş yakında eklenecek.", "info");
      }, 900);
    });
  });
})();
