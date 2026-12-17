(function () {
  "use strict";

  const Nova = window.Nova;
  const { $, el, shake } = Nova;
  const { panels, setView, showDone } = Nova.views;

  const OTP_DEMO = "123456";
  const MAX_ATTEMPTS = 3;
  const LOCK_SECONDS = 30;

  const row = $("#otpRow");
  const meta = $("#otpMeta");
  const resendBtn = $("#resend");
  const resendT = $("#resendT");

  const inputs = Array.from({ length: 6 }, (_, i) => {
    const input = el("input");
    input.type = "text";
    input.inputMode = "numeric";
    input.maxLength = 1;
    input.setAttribute("autocomplete", i ? "off" : "one-time-code");
    input.setAttribute("aria-label", `Doğrulama kodu ${i + 1}. hane`);
    row.append(input);
    return input;
  });

  const value = () => inputs.map((i) => i.value).join("");

  function resetInputs() {
    inputs.forEach((i) => {
      i.value = "";
      i.classList.remove("filled");
    });
  }

  let attempts = 0;
  let resendTimer = null;
  let lockTimer = null;

  function startResend() {
    clearInterval(resendTimer);
    let left = 30;
    resendBtn.disabled = true;
    resendT.textContent = left;
    resendTimer = setInterval(() => {
      resendT.textContent = --left;
      if (left <= 0) {
        clearInterval(resendTimer);
        resendBtn.disabled = false;
      }
    }, 1000);
  }

  function lock() {
    row.classList.add("locked");
    let left = LOCK_SECONDS;
    const update = () => {
      meta.textContent = `Çok fazla deneme yaptın. ${left} saniye sonra tekrar dene.`;
      meta.classList.add("danger");
    };
    update();
    lockTimer = setInterval(() => {
      if (--left <= 0) {
        clearInterval(lockTimer);
        attempts = 0;
        row.classList.remove("locked");
        meta.classList.remove("danger");
        meta.textContent = "6 haneli kodu e-postana gönderdik.";
        inputs[0].focus();
        return;
      }
      update();
    }, 1000);
  }

  inputs.forEach((input, i) => {
    input.oninput = () => {
      input.value = input.value.replace(/\D/g, "").slice(-1);
      input.classList.toggle("filled", !!input.value);
      if (input.value && i < 5) inputs[i + 1].focus();
      if (value().length === 6) $(".btn", panels.otp).click();
    };
    input.onkeydown = (e) => {
      if (e.key === "Backspace" && !input.value && i > 0) {
        inputs[i - 1].focus();
        inputs[i - 1].value = "";
        inputs[i - 1].classList.remove("filled");
        e.preventDefault();
      }
      if (e.key === "ArrowLeft" && i > 0) inputs[i - 1].focus();
      if (e.key === "ArrowRight" && i < 5) inputs[i + 1].focus();
    };
    input.onpaste = (e) => {
      e.preventDefault();
      const pasted = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6);
      if (!pasted) return;
      pasted.split("").forEach((ch, j) => {
        inputs[j].value = ch;
        inputs[j].classList.add("filled");
      });
      inputs[Math.min(pasted.length, 5)].focus();
      if (value().length === 6) $(".btn", panels.otp).click();
    };
  });

  resendBtn.onclick = () => {
    if (resendBtn.disabled) return;
    Nova.toast("Yeni kod e-postana gönderildi. 📬", "info");
    resetInputs();
    inputs[0].focus();
    startResend();
  };

  panels.otp.onsubmit = (e) => {
    e.preventDefault();
    if (row.classList.contains("locked")) return;
    const code = value();
    if (code.length < 6) {
      Nova.toast("6 haneli kodun tamamını gir.", "error");
      shake(panels.otp);
      return;
    }
    const btn = $(".btn", panels.otp);
    btn.classList.add("loading");
    $("span", btn).textContent = "Doğrulanıyor…";
    setTimeout(() => {
      btn.classList.remove("loading");
      $("span", btn).textContent = btn.dataset.label;
      if (code === OTP_DEMO) {
        Nova.toast("E-postan doğrulandı. Hesabın hazır! ✨", "success");
        resetInputs();
        clearInterval(resendTimer);
        resendBtn.disabled = true;
        attempts = 0;
        showDone("Hesabın hazır ✨", "E-postan doğrulandı. Şimdi giriş yapabilirsin.", "login");
        return;
      }
      attempts++;
      Nova.toast(
        attempts >= MAX_ATTEMPTS ? "Hesap 30 saniye kilitlendi." : "Kod hatalı. Kalan deneme: " + (MAX_ATTEMPTS - attempts),
        "error"
      );
      resetInputs();
      inputs[0].focus();
      if (attempts >= MAX_ATTEMPTS) lock();
    }, 1300);
  };

  window.Nova.otp = { startResend };
})();
