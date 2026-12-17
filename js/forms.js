(function () {
  "use strict";

  const Nova = window.Nova;
  const { $, field, bindClear } = Nova;
  const { panels, setView, setMsg, clearMsg, showDone } = Nova.views;

  const REMEMBER_KEY = "nova-email";
  const REMEMBERED = localStorage.getItem(REMEMBER_KEY) || "";
  const DEMO = { email: "demo@nova.app", pass: "Nova123!x" };

  const FORMS = {
    login: {
      el: panels.login,
      fields: [
        ["loginEmail", "email", "mail", "f.email", "email", "e.email"],
        ["loginPass", "password", "lock", "f.pass", "current-password", "e.pass"]
      ],
      rules: [
        ["loginEmail", (v) => Nova.EMAIL.test(v.trim())],
        ["loginPass", (v) => v.length >= 6]
      ]
    },
    signup: {
      el: panels.signup,
      fields: [
        ["regName", "text", "user", "f.name", "name", "e.name"],
        ["regEmail", "email", "mail", "f.email", "email", "e.email"],
        ["regPass", "password", "lock", "f.newpass", "new-password", "e.strongpass", { strength: true, generator: true }],
        ["regPass2", "password", "lock", "f.confirmpass", "new-password", "e.match"]
      ],
      rules: [
        ["regName", (v) => v.trim().length >= 2],
        ["regEmail", (v) => Nova.EMAIL.test(v.trim())],
        ["regPass", (v) => Nova.pwScore(v).score >= 3 && v.length >= 8],
        ["regPass2", (v) => v && v === $("#regPass").value]
      ]
    },
    forgot: {
      el: panels.forgot,
      fields: [["forgotEmail", "email", "mail", "f.email", "email", "e.email"]],
      rules: [["forgotEmail", (v) => Nova.EMAIL.test(v.trim())]]
    }
  };

  for (const form of Object.values(FORMS)) {
    const box = $("[data-fields]", form.el);
    form.fields.forEach((args) => box.append(field(...args)));
    form.rules.forEach(([id]) => bindClear($("#" + id), $("#" + id + "Field")));
  }

  function withLoading(form, busyKey, onDone) {
    const btn = $(".btn", form);
    const label = $("span", btn);
    btn.classList.add("loading");
    label.textContent = Nova.t(busyKey);
    clearMsg();
    setTimeout(() => {
      btn.classList.remove("loading");
      label.textContent = Nova.t(label.dataset.i18n);
      onDone();
    }, 1400);
  }

  const rememberBox = $("#remember");

  if (REMEMBERED) {
    $("#loginEmail").value = REMEMBERED;
    rememberBox.checked = true;
  }

  FORMS.login.el.onsubmit = (e) => {
    e.preventDefault();
    if (!validate(FORMS.login)) {
      setMsg(Nova.t("msg.invalid"), "error");
      return;
    }
    const email = $("#loginEmail").value.trim();
    withLoading(FORMS.login.el, "busy.default", () => {
      if (rememberBox.checked) localStorage.setItem(REMEMBER_KEY, email);
      else localStorage.removeItem(REMEMBER_KEY);
      Nova.toast(Nova.t("t.loginOk"), "success");
      FORMS.login.el.reset();
      rememberBox.checked = localStorage.getItem(REMEMBER_KEY) === email;
      Nova.confetti();
      showDone("login", "login");
    });
  };

  $("#demoFill").onclick = () => {
    $("#loginEmail").value = DEMO.email;
    $("#loginPass").value = DEMO.pass;
    ["loginEmail", "loginPass"].forEach((id) =>
      $("#" + id + "Field").classList.remove("invalid")
    );
    setMsg(Nova.t("msg.demo"), "success");
  };

  const terms = $("#terms");
  terms.onchange = () => {
    $("#termsErr").classList.toggle("show", !terms.checked);
    $("#termsRow").classList.toggle("invalid", !terms.checked);
  };

  $("#regPass").addEventListener("input", (e) =>
    Nova.paintStrength($("#strength"), e.target.value)
  );

  FORMS.signup.el.onsubmit = (e) => {
    e.preventDefault();
    if (!validate(FORMS.signup)) {
      setMsg(Nova.t("msg.signup"), "error");
      return;
    }
    if (!terms.checked) {
      $("#termsErr").classList.add("show");
      $("#termsRow").classList.add("invalid");
      Nova.shake(FORMS.signup.el);
      return;
    }
    withLoading(FORMS.signup.el, "busy.signup", () => {
      Nova.toast(Nova.t("t.otpSent"), "success");
      Nova.otp.startResend();
      setView("otp");
      FORMS.signup.el.reset();
      Nova.paintStrength($("#strength"), "");
    });
  };

  FORMS.forgot.el.onsubmit = (e) => {
    e.preventDefault();
    if (!validate(FORMS.forgot)) return;
    withLoading(FORMS.forgot.el, "busy.forgot", () => {
      Nova.toast(Nova.t("t.resetSent"), "success");
      FORMS.forgot.el.reset();
      setTimeout(() => setView("login"), 1200);
    });
  };

  Nova.onLang(() => {
    const regPass = $("#regPass");
    if (regPass && $("#strength")) Nova.paintStrength($("#strength"), regPass.value);
  });
})();
