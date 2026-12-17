(function () {
  "use strict";

  const App = (window.Nova = window.Nova || {});

  const DICT = {
    tr: {
      "marquee": "★ Nova'ya katıl ★ 100% ücretsiz ★ 30 saniyede kayıt ★ Kredi kartı gerekmez ★ 12.000+ kullanıcı ★ Verilerin sende kalır ★",
      "brand.tag": "Hesap Merkezi",
      "tab.login": "Giriş Yap",
      "tab.signup": "Kayıt Ol",
      "remember": "Beni hatırla",
      "forgot.link": "Şifremi unuttum",
      "demo.fill": "Demo doldur",
      "btn.login": "Giriş Yap",
      "btn.signup": "Hesap Oluştur",
      "btn.forgot": "Bağlantı Gönder",
      "btn.otp": "Doğrula",
      "back.login": "Girişe dön",
      "back.signup": "Kayda dön",
      "divider": "veya şununla devam et",
      "foot": "Devam ederek <a href=\"#\" data-modal>Kullanım Koşulları</a>'nı ve <a href=\"#\" data-modal>Gizlilik Politikası</a>'nı kabul etmiş olursun.",
      "terms.accept": "<a href=\"#\" data-modal>Kullanım koşulları</a>'nı ve <a href=\"#\" data-modal>gizlilik politikası</a>'nı kabul ediyorum",
      "login.title": "Tekrar Hoş Geldin",
      "login.sub": "{g} — devam etmek için hesabına giriş yap",
      "signup.title": "Aramıza Katıl",
      "signup.sub": "30 saniyede hesabını oluştur",
      "forgot.title": "Şifreni Mi Unuttun?",
      "forgot.sub": "E-postanı gir, şifre sıfırlama bağlantısını gönderelim.",
      "otp.title": "E-postanı Doğrula",
      "otp.meta": "6 haneli kodu e-postana gönderdik.",
      "otp.demo": "Demo kodu: <code>123456</code>",
      "otp.resend.wait": "Kodu tekrar gönder ({s}s)",
      "otp.resend.ready": "Kodu tekrar gönder",
      "otp.digit": "Doğrulama kodu {n}. hane",
      "otp.locked": "Çok fazla deneme yaptın. {s} saniye sonra tekrar dene.",
      "otp.subtitle": "{m} 6 haneli bir kod gönderdik.",
      "caps.hint": "Caps Lock açık",
      "strength.0": "Şifre gücü",
      "strength.1": "Zayıf",
      "strength.2": "Orta",
      "strength.3": "İyi",
      "strength.4": "Güçlü",
      "req.len": "En az 8 karakter",
      "req.case": "Büyük + küçük harf",
      "req.digit": "Rakam içerir",
      "req.symbol": "Sembol içerir",
      "f.email": "E-posta adresi",
      "f.pass": "Şifre",
      "f.name": "Ad Soyad",
      "f.newpass": "Şifre oluştur",
      "f.confirmpass": "Şifreyi onayla",
      "e.email": "Geçerli bir e-posta adresi gir",
      "e.pass": "Şifre en az 6 karakter olmalı",
      "e.name": "Adını yaz (en az 2 karakter)",
      "e.strongpass": "Şifren tüm koşulları karşılamalı",
      "e.match": "Şifreler eşleşmiyor",
      "e.terms": "Devam etmek için koşulları kabul etmelisin",
      "msg.invalid": "Lütfen işaretli alanları kontrol et.",
      "msg.signup": "Kayıt tamamlanamadı, işaretli alanları düzelt.",
      "msg.demo": "Demo verileri dolduruldu. Butona bas ve giriş yap!",
      "busy.default": "Bekle…",
      "busy.signup": "Hesap oluşturuluyor…",
      "busy.forgot": "Gönderiliyor…",
      "busy.otp": "Doğrulanıyor…",
      "done.login.title": "Tekrar hoş geldin 👋",
      "done.login.text": "Hesabına giriş yaptın. Panon hazırlanıyor…",
      "done.otp.title": "Hesabın hazır ✨",
      "done.otp.text": "E-postan doğrulandı. Şimdi giriş yapabilirsin.",
      "t.loginOk": "Giriş başarılı. Hoş geldin! 🎉",
      "t.otpSent": "Doğrulama kodu e-postana gönderildi. 📬",
      "t.resetSent": "Sıfırlama bağlantısı e-postana gönderildi. 📬",
      "t.newCode": "Yeni kod e-postana gönderildi. 📬",
      "t.otpOk": "E-postan doğrulandı. Hesabın hazır! ✨",
      "t.otpShort": "6 haneli kodun tamamını gir.",
      "t.otpWrong": "Kod hatalı. Kalan deneme: {n}",
      "t.otpLocked": "Hesap 30 saniye kilitlendi.",
      "t.social": "{p} ile giriş yakında eklenecek.",
      "t.passGen": "Güçlü şifre üretildi ve panoya kopyalandı 📋",
      "t.passGenCopyFail": "Şifre üretildi (panoya kopyalanamadı)",
      "modal.title": "Kullanım Koşulları ve Gizlilik",
      "modal.body": "<p><b>1. Kullanım.</b> Nova'yı kullanırken yasaları ve başkalarının haklarını ihlal eden davranışlardan kaçınırsın. Hesabın senden sorumludur, şifreni kimseyle paylaşmazsın.</p><p><b>2. Gizlilik.</b> Verilerin uçtan uca korunur; üçüncü taraflarla izinsiz paylaşılmaz. Dilediğin an hesabını ve verilerini silebilirsin.</p><p><b>3. Çerezler.</b> Yalnızca tema ve e-posta hatırlama gibi işlevler için tarayıcında bilgi saklanır.</p><p><b>4. Değişiklikler.</b> Bu koşullarda yapılacak değişiklikler bu sayfada yayınlanır.</p>",
      "modal.close": "Kapat",
      "lang.aria": "Dili değiştir",
      "theme.aria": "Tema değiştir",
      "aria.eye": "Şifreyi göster veya gizle",
      "aria.gen": "Güçlü şifre üret ve kopyala"
    },
    en: {
      "marquee": "★ Join Nova ★ 100% free ★ Sign up in 30 seconds ★ No credit card ★ 12,000+ users ★ Your data stays yours ★",
      "brand.tag": "Account Hub",
      "tab.login": "Sign In",
      "tab.signup": "Sign Up",
      "remember": "Remember me",
      "forgot.link": "Forgot password?",
      "demo.fill": "Fill demo",
      "btn.login": "Sign In",
      "btn.signup": "Create Account",
      "btn.forgot": "Send Link",
      "btn.otp": "Verify",
      "back.login": "Back to sign in",
      "back.signup": "Back to sign up",
      "divider": "or continue with",
      "foot": "By continuing you agree to our <a href=\"#\" data-modal>Terms of Use</a> and <a href=\"#\" data-modal>Privacy Policy</a>.",
      "terms.accept": "I agree to the <a href=\"#\" data-modal>Terms of Use</a> and <a href=\"#\" data-modal>Privacy Policy</a>",
      "login.title": "Welcome Back",
      "login.sub": "{g} — sign in to your account to continue",
      "signup.title": "Join Us",
      "signup.sub": "Create your account in 30 seconds",
      "forgot.title": "Forgot Your Password?",
      "forgot.sub": "Enter your email and we'll send you a reset link.",
      "otp.title": "Verify Your Email",
      "otp.meta": "We sent a 6-digit code to your email.",
      "otp.demo": "Demo code: <code>123456</code>",
      "otp.resend.wait": "Resend code ({s}s)",
      "otp.resend.ready": "Resend code",
      "otp.digit": "Verification code, digit {n}",
      "otp.locked": "Too many attempts. Try again in {s} seconds.",
      "otp.subtitle": "We sent a 6-digit code to {m}",
      "caps.hint": "Caps Lock is on",
      "strength.0": "Password strength",
      "strength.1": "Weak",
      "strength.2": "Fair",
      "strength.3": "Good",
      "strength.4": "Strong",
      "req.len": "At least 8 characters",
      "req.case": "Upper + lower case",
      "req.digit": "Contains a digit",
      "req.symbol": "Contains a symbol",
      "f.email": "Email address",
      "f.pass": "Password",
      "f.name": "Full name",
      "f.newpass": "Create password",
      "f.confirmpass": "Confirm password",
      "e.email": "Enter a valid email address",
      "e.pass": "Password must be at least 6 characters",
      "e.name": "Enter your name (at least 2 characters)",
      "e.strongpass": "Your password must meet all conditions",
      "e.match": "Passwords do not match",
      "e.terms": "You must accept the terms to continue",
      "msg.invalid": "Please check the marked fields.",
      "msg.signup": "Sign-up failed, please fix the marked fields.",
      "msg.demo": "Demo data filled. Hit the button and sign in!",
      "busy.default": "Wait…",
      "busy.signup": "Creating account…",
      "busy.forgot": "Sending…",
      "busy.otp": "Verifying…",
      "done.login.title": "Welcome back 👋",
      "done.login.text": "You are signed in. Preparing your dashboard…",
      "done.otp.title": "Your account is ready ✨",
      "done.otp.text": "Email verified. You can sign in now.",
      "t.loginOk": "Signed in successfully. Welcome! 🎉",
      "t.otpSent": "Verification code sent to your email. 📬",
      "t.resetSent": "Reset link sent to your email. 📬",
      "t.newCode": "A new code was sent to your email. 📬",
      "t.otpOk": "Email verified. Your account is ready! ✨",
      "t.otpShort": "Enter all 6 digits of the code.",
      "t.otpWrong": "Wrong code. Attempts left: {n}",
      "t.otpLocked": "Locked for 30 seconds.",
      "t.social": "Sign-in with {p} is coming soon.",
      "t.passGen": "Strong password generated and copied to clipboard 📋",
      "t.passGenCopyFail": "Password generated (could not copy)",
      "modal.title": "Terms of Use & Privacy",
      "modal.body": "<p><b>1. Use.</b> While using Nova you agree not to violate any laws or the rights of others. Your account is your responsibility; never share your password.</p><p><b>2. Privacy.</b> Your data is protected end-to-end and never shared with third parties without consent. You may delete your account and data at any time.</p><p><b>3. Cookies.</b> We store information in your browser only for features like theme and email recall.</p><p><b>4. Changes.</b> Any changes to these terms will be published on this page.</p>",
      "modal.close": "Close",
      "lang.aria": "Change language",
      "theme.aria": "Toggle theme",
      "aria.eye": "Show or hide password",
      "aria.gen": "Generate and copy a strong password"
    }
  };

  let lang = localStorage.getItem("lang") || "tr";
  if (!DICT[lang]) lang = "tr";
  const listeners = [];

  App.t = (key, vars) => {
    let text = (DICT[lang] && DICT[lang][key]) || DICT.tr[key] || key;
    if (vars) for (const k in vars) text = text.replace("{" + k + "}", vars[k]);
    return text;
  };

  App.getLang = () => lang;

  App.onLang = (fn) => listeners.push(fn);

  function applyStatic() {
    document.documentElement.lang = lang;
    document.title = lang === "tr" ? "Nova — Hesabına Giriş Yap" : "Nova — Sign In";
    $$all("[data-i18n]").forEach((node) => (node.textContent = App.t(node.dataset.i18n)));
    $$all("[data-i18n-html]").forEach((node) => (node.innerHTML = App.t(node.dataset.i18nHtml)));
    $$all("[data-i18n-aria]").forEach((node) => node.setAttribute("aria-label", App.t(node.dataset.i18nAria)));
  }

  function $$all(sel) {
    return [...document.querySelectorAll(sel)];
  }

  App.setLang = (next) => {
    if (!DICT[next] || next === lang) return;
    lang = next;
    localStorage.setItem("lang", lang);
    applyStatic();
    const btn = document.getElementById("langBtn");
    if (btn) btn.textContent = lang === "tr" ? "EN" : "TR";
    listeners.forEach((fn) => fn());
  };

  App.initI18n = () => {
    applyStatic();
    const btn = document.getElementById("langBtn");
    if (btn) {
      btn.textContent = lang === "tr" ? "EN" : "TR";
      btn.setAttribute("aria-label", App.t("lang.aria"));
      btn.addEventListener("click", () => App.setLang(lang === "tr" ? "en" : "tr"));
    }
  };
})();
