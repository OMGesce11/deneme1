(function () {
  "use strict";

  const { $, el } = window.Nova;
  const ICONS = { success: "i-check", error: "i-x", info: "i-info" };

  function toast(text, type = "info") {
    const item = el("div", "toast " + type, `<svg><use href="#${ICONS[type]}"/></svg><span></span>`);
    item.lastElementChild.textContent = text;
    $("#toasts").append(item);
    setTimeout(() => {
      item.classList.add("out");
      item.onanimationend = () => item.remove();
    }, 3200);
  }

  window.Nova.toast = toast;
})();
