(function () {
  "use strict";

  const App = (window.Nova = window.Nova || {});

  App.$ = (sel, root) => (root || document).querySelector(sel);
  App.$$ = (sel, root) => [...(root || document).querySelectorAll(sel)];

  App.el = (tag, cls, html) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  };

  const rootEl = document.documentElement;

  App.getTheme = () => rootEl.dataset.theme;

  App.setTheme = (value) => {
    rootEl.dataset.theme = value;
    localStorage.setItem("theme", value);
  };

  App.initTheme = () => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") rootEl.dataset.theme = saved;
    App.$("#themeBtn").addEventListener("click", () => {
      App.setTheme(App.getTheme() === "dark" ? "light" : "dark");
    });
  };

  App.greeting = () => {
    const h = new Date().getHours();
    if (h < 6) return "İyi geceler";
    if (h < 12) return "Günaydın";
    if (h < 18) return "İyi günler";
    return "İyi akşamlar";
  };
})();
