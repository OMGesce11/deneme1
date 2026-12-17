(function () {
  "use strict";

  const Nova = window.Nova;
  const { $, el } = Nova;

  function bindEyeToggle(wrap) {
    const btn = el("button", "eye", '<svg><use href="#i-eye"/></svg>');
    btn.type = "button";
    btn.setAttribute("data-i18n-aria", "aria.eye");
    btn.setAttribute("aria-label", Nova.t("aria.eye"));
    const input = wrap.querySelector("input");
    btn.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.querySelector("use").setAttribute("href", show ? "#i-eye-off" : "#i-eye");
      input.focus();
    });
    wrap.append(btn);
  }

  function bindGenerator(wrap) {
    const btn = el("button", "gen", '<svg><use href="#i-spark"/></svg>');
    btn.type = "button";
    btn.setAttribute("data-i18n-aria", "aria.gen");
    btn.setAttribute("aria-label", Nova.t("aria.gen"));
    btn.title = Nova.t("aria.gen");
    btn.addEventListener("click", () => {
      const input = wrap.querySelector("input");
      const generated = Nova.password.generate(14);
      input.value = generated;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.focus();
      Nova.password.copy(generated).then((ok) =>
        Nova.toast(ok ? Nova.t("t.passGen") : Nova.t("t.passGenCopyFail"), "success")
      );
    });
    wrap.append(btn);
  }

  function bindCapsHint(wrap) {
    const hint = el("p", "hint", '<svg><use href="#i-caps"/></svg><span data-i18n="caps.hint"></span>');
    hint.setAttribute("data-i18n-aria", "caps.hint");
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
      '<div class="bars"><i></i><i></i><i></i><i></i></div><p data-i18n="strength.0"></p><div class="reqs"></div>';
    const list = box.querySelector(".reqs");
    ["len", "case", "digit", "symbol"].forEach((key) => {
      const req = el("span", "req", `<svg><use href="#i-check"/></svg><span data-i18n="req.${key}"></span>`);
      req.dataset.req = key;
      list.append(req);
    });
    return box;
  }

  function field(id, type, icon, labelKey, autocomplete, errKey, opts = {}) {
    const wrap = el("div", "field");
    wrap.id = id + "Field";
    wrap.innerHTML =
      `<input type="${type}" id="${id}" placeholder=" " autocomplete="${autocomplete}">` +
      `<label for="${id}"><svg><use href="#i-${icon}"/></svg><span data-i18n="${labelKey}"></span></label>` +
      `<p class="err" data-i18n="${errKey}"></p>`;
    if (type === "password") {
      bindEyeToggle(wrap);
      bindCapsHint(wrap);
    }
    if (opts.generator) bindGenerator(wrap);
    if (opts.strength) wrap.append(buildStrength());
    return wrap;
  }

  window.Nova.field = field;
  window.Nova.bindClear = (input, wrap) =>
    input.addEventListener("input", () => wrap.classList.remove("invalid"));
})();
