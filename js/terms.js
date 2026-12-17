(function () {
  "use strict";

  const { $ } = window.Nova;
  const modal = $("#termsModal");
  const closeBtn = $("#modalClose");

  function open() {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    closeBtn.focus();
  }

  function close() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-modal]");
    if (link) {
      e.preventDefault();
      open();
    }
  });

  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) close();
  });
})();
