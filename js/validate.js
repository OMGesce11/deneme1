(function () {
  "use strict";

  const { $, $$ } = window.Nova;
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const LABELS = ["Şifre gücü", "Zayıf", "Orta", "İyi", "Güçlü"];

  function pwScore(value) {
    const checks = {
      len: value.length >= 8,
      case: /[a-zçğıöşü]/.test(value) && /[A-ZÇĞİÖŞÜ]/.test(value),
      digit: /\d/.test(value),
      symbol: /[^A-Za-zÇĞİÖŞÜçğıöşü0-9]/.test(value)
    };
    let score = Object.values(checks).filter(Boolean).length;
    if (value.length >= 12 && score >= 3) score = 4;
    return { checks, score };
  }

  function paintStrength(strength, value) {
    if (!value) {
      strength.classList.remove("show");
      strength.dataset.s = "0";
      $("p", strength).textContent = LABELS[0];
      $$(".req", strength).forEach((r) => r.classList.remove("ok"));
      return;
    }
    const { checks, score } = pwScore(value);
    strength.classList.add("show");
    strength.dataset.s = String(score);
    $("p", strength).textContent = LABELS[score];
    Object.keys(checks).forEach((key) =>
      $(`[data-req="${key}"]`, strength).classList.toggle("ok", checks[key])
    );
  }

  function validate(form) {
    let ok = true;
    form.rules.forEach(([id, test]) => {
      const bad = !test($("#" + id).value);
      $("#" + id + "Field").classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) shake(form.el);
    return ok;
  }

  function shake(node) {
    node.classList.remove("shake");
    void node.offsetWidth;
    node.classList.add("shake");
  }

  window.Nova.EMAIL = EMAIL;
  window.Nova.pwScore = pwScore;
  window.Nova.paintStrength = paintStrength;
  window.Nova.validate = validate;
  window.Nova.shake = shake;
})();
