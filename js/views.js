(function () {
  "use strict";

  const Nova = window.Nova;
  const { $, $$, greeting } = Nova;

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

  let current = "login";

  function title(viewKey) {
    return viewKey === "login"
      ? Nova.t("login.title")
      : viewKey === "signup"
        ? Nova.t("signup.title")
        : viewKey === "forgot"
          ? Nova.t("forgot.title")
          : Nova.t("otp.title");
  }

  function subtitle(viewKey) {
    if (viewKey === "login") return Nova.t("login.sub", { g: greeting() });
    if (viewKey === "signup") return Nova.t("signup.sub");
    if (viewKey === "forgot") return Nova.t("forgot.sub");
    const email = $("#regEmail").value.trim();
    return Nova.t("otp.subtitle", { m: email ? email : Nova.t("f.email") });
  }

  function renderText() {
    $("#title").textContent = current === "done" ? "" : title(current);
    $("#subtitle").textContent = current === "done" ? "" : subtitle(current);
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
    current = viewKey;
    renderText();
    clearMsg();
    if (viewKey === "otp") setTimeout(() => $(".otp input").focus(), 320);
  }

  function showDone(doneKey, thenView) {
    Object.values(panels).forEach((panel) => {
      panel.hidden = true;
      panel.classList.remove("active");
    });
    tabsEl.style.display = "none";
    socialBlock.style.display = "none";
    doneView.classList.add("active", "play");
    doneView.setAttribute("aria-hidden", "false");
    $("#doneTitle").textContent = Nova.t("done." + doneKey + ".title");
    $("#doneText").textContent = Nova.t("done." + doneKey + ".text");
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

  Nova.onLang(() => renderText());

  Nova.views = { panels, tabsEl, socialBlock, setView, showDone, setMsg, clearMsg, refresh: renderText };
})();
