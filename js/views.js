(function () {
  "use strict";

  const { $, greeting } = window.Nova;

  const panels = {
    login: $("#f-login"),
    signup: $("#f-signup"),
    forgot: $("#f-forgot"),
    otp: $("#f-otp")
  };
  const tabsEl = $("#tabs");
  const socialBlock = $("#socialBlock");
  const doneView = $("#done");
  const msg = $("#msg");

  const TEXT = {
    login: { t: "Tekrar Hoş Geldin", s: greeting() + " — devam etmek için hesabına giriş yap" },
    signup: { t: "Aramıza Katıl", s: "30 saniyede hesabını oluştur" },
    forgot: { t: "Şifreni Mi Unuttun?", s: "Merak etme, hepimizin başına gelir" },
    otp: { t: "E-postanı Doğrula", s: "" }
  };

  let current = "login";

  function setTitle(viewKey) {
    $("#title").textContent = TEXT[viewKey].t;
    if (viewKey === "otp") {
      const email = $("#regEmail").value.trim();
      $("#subtitle").textContent =
        (email ? email + " adresine" : "E-posta adresine") + " 6 haneli bir kod gönderdik.";
    } else {
      $("#subtitle").textContent = TEXT[viewKey].s;
    }
  }

  function setView(viewKey) {
    if (viewKey === current) return;
    Object.entries(panels).forEach(([name, panel]) => {
      panel.hidden = name !== viewKey;
      panel.classList.toggle("active", name === viewKey);
    });
    doneView.classList.remove("active", "play");
    doneView.setAttribute("aria-hidden", "true");
    const isAuth = viewKey === "login" || viewKey === "signup";
    tabsEl.style.display = isAuth ? "grid" : "none";
    socialBlock.style.display = isAuth ? "block" : "none";
    $$("#tabs .tab").forEach((tab) => {
      const active = tab.dataset.view === viewKey;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active);
    });
    setTitle(viewKey);
    clearMsg();
    current = viewKey;
    if (viewKey === "otp") setTimeout(() => $(".otp input").focus(), 320);
  }

  function showDone(title, text, thenView) {
    Object.values(panels).forEach((panel) => {
      panel.hidden = true;
      panel.classList.remove("active");
    });
    tabsEl.style.display = "none";
    socialBlock.style.display = "none";
    doneView.classList.add("active", "play");
    doneView.setAttribute("aria-hidden", "false");
    $("#doneTitle").textContent = title;
    $("#doneText").textContent = text;
    $("#title").textContent = "";
    $("#subtitle").textContent = "";
    clearMsg();
    current = "done";
    setTimeout(() => {
      doneView.classList.remove("play");
      setView(thenView);
    }, 3200);
  }

  function setMsg(text, type) {
    msg.textContent = text;
    msg.className = "msg show " + type;
  }

  function clearMsg() {
    msg.className = "msg";
  }

  window.Nova.views = { panels, tabsEl, socialBlock, TEXT, setView, showDone, setMsg, clearMsg };
})();
