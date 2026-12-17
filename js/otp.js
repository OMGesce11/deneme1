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

  const inputs = Array.from({ length: 6 }, (_, i) => {
    const input = el("input");
    input.type = "text";
    input.inputMode = "numeric";
    input.maxLength = 1;
    input.setAttribute("autocomplete", i ? "off" : "one-time-code");
    input.setAttribute("aria-label", Nova.t("otp.digit", { n: i + 1 }));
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
  let locked = false;
  let resendLeft = 0;

  function resendLabel() {
    resendBtn.textContent = resendBtn.disabled
      ? Nova.t("otp.resend.wait", { s: resendLeft })
      : Nova.t("otp.resend.ready");
  }

  function startResend() {
    clearInterval(resendTimer);
    resendLeft = 30;
    resendBtn.disabled = true;
    resendLabel();
    resendTimer = setInterval(() => {
      resendLeft--;
      resendLabel();
      if (resendLeft <= 0) {
        clearInterval(resendTimer);
        resendBtn.disabled = false;
        resendLabel();
      }
    }, 1000);
  }

  function lock() {
    locked = true;
    row.classList.add("locked");
    let left = LOCK_SECONDS;
    const render = () => {
      meta.textContent = Nova.t("otp.locked", { s: left });
      meta.classList.add("danger");
    };
    render();
    lockTimer = setInterval(() => {
      left--;
      if (left <= 0) {
        clearInterval(lockTimer);
        locked = false;
        attempts = 0;
        row.classList.remove("locked");
        meta.classList.remove("danger");
        meta.textContent = Nova.t("otp.meta");
        inputs[0].focus();
        return;
      }
      render();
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
    Nova.toast(Nova.t("t.newCode"), "info");
    resetInputs();
    inputs[0].focus();
    startResend();
  };

  panels.otp.onsubmit = (e) => {
    e.preventDefault();
    if (locked) return;
    const code = value();
    if (code.length < 6) {
      Nova.toast(Nova.t("t.otpShort"), "error");
      shake(panels.otp);
      return;
    }
    const btn = $(".btn", panels.otp);
    const label = $("span", btn);
    btn.classList.add("loading");
    label.textContent = Nova.t("busy.otp");
    setTimeout(() => {
      btn.classList.remove("loading");
      label.textContent = Nova.t(label.dataset.i18n);
      if (code === OTP_DEMO) {
        Nova.toast(Nova.t("t.otpOk"), "success");
        resetInputs();
        clearInterval(resendTimer);
        resendBtn.disabled = true;
        attempts = 0;
        Nova.confetti();
        showDone("otp", "login");
        return;
      }
      attempts++;
      Nova.toast(
        attempts >= MAX_ATTEMPTS ? Nova.t("t.otpLocked") : Nova.t("t.otpWrong", { n: MAX_ATTEMPTS - attempts }),
        "error"
      );
      resetInputs();
      inputs[0].focus();
      if (attempts >= MAX_ATTEMPTS) lock();
    }, 1300);
  };

  Nova.onLang(() => {
    if (!locked) meta.textContent = Nova.t("otp.meta");
    resendLabel();
    inputs.forEach((input, i) =>
      input.setAttribute("aria-label", Nova.t("otp.digit", { n: i + 1 }))
    );
  });

  Nova.otp = { startResend };
})();
