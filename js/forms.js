(function () {
  "use strict";

  const Nova = window.Nova;
  const { $, $$, el, field, bindClear, validate, paintStrength, shake } = Nova;
  const { panels, setView, setMsg, clearMsg, showDone } = Nova.views;

  const REMEMBER_KEY = "nova-email";
  const REMEMBERED = localStorage.getItem(REMEMBER_KEY) || "";
  const DEMO = { email: "demo@nova.app", pass: "Nova123!" };

  const FORMS = {
    login: {
      el: panels.login,
      fields: [
        ["loginEmail", "email", "mail", "E-posta adresi", "email", "Geçerli bir e-posta adresi gir"],
        ["loginPass", "password", "lock", "Şifre", "current-password", "Şifre en az 6 karakter olmalı"]
      ],
      rules: [
        ["loginEmail", (v) => Nova.EMAIL.test(v.trim())],
        ["loginPass", (v) => v.length >= 6]
      ]
    },
    signup: {
      el: panels.signup,
      fields: [
        ["regName", "text", "user", "Ad Soyad", "name", "Adını yaz (en az 2 karakter)"],
        ["regEmail", "email", "mail", "E-posta adresi", "email", "Geçerli bir e-posta adresi gir"],
        ["regPass", "password", "lock", "Şifre oluştur", "new-password", "Şifren tüm koşulları karşılamalı", { strength: true }],
        ["regPass2", "password", "lock", "Şifreyi onayla", "new-password", "Şifreler eşleşmiyor"]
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
      fields: [["forgotEmail", "email", "mail", "E-posta adresi", "email", "Geçerli bir e-posta adresi gir"]],
      rules: [["forgotEmail", (v) => Nova.EMAIL.test(v.trim())]]
    }
  };

  for (const form of Object.values(FORMS)) {
    const box = $("[data-fields]", form.el);
    form.fields.forEach((args) => box.append(field(...args)));
    form.rules.forEach(([id]) => bindClear($("#" + id), $("#" + id + "Field")));
  }

  function withLoading(form, onDone, busyText) {
    const btn = $(".btn", form);
    btn.classList.add("loading");
    $("span", btn).textContent = busyText || "Bekle…";
    clearMsg();
    setTimeout(() => {
      btn.classList.remove("loading");
      $("span", btn).textContent = btn.dataset.label;
      onDone();
    }, 1400);
  }

  const loginForm = FORMS.login;
  const rememberBox = $("#remember");

  if (REMEMBERED) {
    $("#loginEmail").value = REMEMBERED;
    $("#loginEmail").dispatchEvent(new Event("input", { bubbles: true }));
    rememberBox.checked = true;
  }

  loginForm.el.onsubmit = (e) => {
    e.preventDefault();
    if (!validate(loginForm)) {
      setMsg("Lütfen işaretli alanları kontrol et.", "error");
      return;
    }
    const email = $("#loginEmail").value.trim();
    withLoading(loginForm.el, () => {
      if (rememberBox.checked) localStorage.setItem(REMEMBER_KEY, email);
      else localStorage.removeItem(REMEMBER_KEY);
      Nova.toast("Giriş başarılı. Hoş geldin! 🎉", "success");
      loginForm.el.reset();
      rememberBox.checked = localStorage.getItem(REMEMBER_KEY) === email;
      showDone("Tekrar hoş geldin 👋", "Hesabına giriş yaptın. Panon hazırlanıyor…", "login");
    });
  };

  $("#demoFill").onclick = () => {
    $("#loginEmail").value = DEMO.email;
    $("#loginPass").value = DEMO.pass;
    setMsg("Demo verileri dolduruldu. Butona bas ve giriş yap!", "success");
  };

  const signupForm = FORMS.signup;
  const terms = $("#terms");

  terms.onchange = () => {
    $("#termsErr").classList.toggle("show", !terms.checked);
    $("#termsRow").classList.toggle("invalid", !terms.checked);
  };

  $("#regPass").addEventListener("input", (e) => paintStrength($("#strength"), e.target.value));

  signupForm.el.onsubmit = (e) => {
    e.preventDefault();
    if (!validate(signupForm)) {
      setMsg("Kayıt tamamlanamadı, işaretli alanları düzelt.", "error");
      return;
    }
    if (!terms.checked) {
      $("#termsErr").classList.add("show");
      $("#termsRow").classList.add("invalid");
      shake(signupForm.el);
      return;
    }
    withLoading(signupForm.el, () => {
      Nova.toast("Doğrulama kodu e-postana gönderildi. 📬", "success");
      Nova.otp.startResend();
      setView("otp");
      signupForm.el.reset();
      paintStrength($("#strength"), "");
    }, "Hesap oluşturuluyor…");
  };

  FORMS.forgot.el.onsubmit = (e) => {
    e.preventDefault();
    if (!validate(FORMS.forgot)) return;
    withLoading(FORMS.forgot.el, () => {
      Nova.toast("Sıfırlama bağlantısı e-postana gönderildi. 📬", "success");
      FORMS.forgot.el.reset();
      setTimeout(() => setView("login"), 1200);
    }, "Gönderiliyor…");
  };

  window.Nova.forms = FORMS;
})();
