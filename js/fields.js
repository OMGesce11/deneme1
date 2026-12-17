(function () {
  "use strict";

  const { $, el } = window.Nova;

  function bindEyeToggle(wrap) {
    const btn = el(
      "button",
      "eye",
      '<svg><use href="#i-eye"/></svg>'
    );
    btn.type = "button";
    btn.setAttribute("aria-label", "Şifreyi göster veya gizle");
    const input = wrap.querySelector("input");
    btn.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.setAttribute("aria-label", show ? "Şifreyi gizle" : "Şifreyi göster");
      btn.querySelector("use").setAttribute("href", show ? "#i-eye-off" : "#i-eye");
      input.focus();
    });
    wrap.append(btn);
  }

  function bindCapsHint(wrap) {
    const hint = el("p", "hint", '<svg><use href="#i-caps"/></svg>Caps Lock açık');
    const input = wrap.querySelector("input");
    ["keydown", "keyup"].forEach((evt) =>
      input.addEventListener(evt, (e) => {
        if (e.getModifierState) hint.classList.toggle("show", e.getModifierState("CapsLock"));
      })
    );
    input.addEventListener("blur", () => hint.classList.remove("show"));
    wrap.append(hint);
  }

  function buildStrength() {
    const box = el("div", "strength");
    box.id = "strength";
    box.dataset.s = "0";
    box.innerHTML =
      '<div class="bars"><i></i><i></i><i></i><i></i></div><p>Şifre gücü</p><div class="reqs"></div>';
    const reqs = {
      len: "En az 8 karakter",
      case: "Büyük + küçük harf",
      digit: "Rakam içerir",
      symbol: "Sembol içerir"
    };
    const list = box.querySelector(".reqs");
    Object.entries(reqs).forEach(([key, label]) => {
      list.append(
        el("span", "req", `<svg><use href="#i-check"/></svg>${label}`)
      ).dataset.req = key;
    });
    return box;
  }

  function field(id, type, icon, label, autocomplete, errorText, opts = {}) {
    const wrap = el("div", "field");
    wrap.id = id + "Field";
    wrap.innerHTML =
      `<input type="${type}" id="${id}" placeholder=" " autocomplete="${autocomplete}">` +
      `<label for="${id}"><svg><use href="#i-${icon}"/></svg>${label}</label>` +
      `<p class="err">${errorText}</p>`;
    if (type === "password") {
      bindEyeToggle(wrap);
      bindCapsHint(wrap);
    }
    if (opts.strength) wrap.append(buildStrength());
    return wrap;
  }

  window.Nova.field = field;
  window.Nova.bindClear = (input, wrap) =>
    input.addEventListener("input", () => wrap.classList.remove("invalid"));
})();
