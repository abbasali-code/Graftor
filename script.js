(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "باز کردن منو");
      navigation.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      menuButton.setAttribute("aria-label", open ? "باز کردن منو" : "بستن منو");
      navigation.classList.toggle("is-open", !open);
    });

    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", (event) => {
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  const backToTop = document.querySelector(".back-to-top");
  const updateScroll = () => {
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 420);
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && navLinks.length && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-38% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
  }

  const bot = document.getElementById("graftor-bot");
  const launcher = document.getElementById("bot-launcher");
  const panel = document.getElementById("bot-panel");
  const hint = document.getElementById("bot-hint");
  const closeButton = document.querySelector(".bot-close");
  const hintClose = document.querySelector(".bot-hint-close");
  const form = document.getElementById("bot-form");
  const input = document.getElementById("bot-input");
  const messages = document.getElementById("bot-messages");
  const suggestions = document.getElementById("bot-suggestions");
  const channelUrl = "https://web.eitaa.com/#@Geraf_Tor_ir";

  const openBot = () => {
    if (!bot || !launcher || !panel) return;
    panel.hidden = false;
    bot.classList.add("is-open");
    launcher.setAttribute("aria-expanded", "true");
    if (hint) hint.hidden = true;
    if (input) input.focus();
  };

  const hideBot = () => {
    if (!bot || !launcher || !panel) return;
    panel.hidden = true;
    bot.classList.remove("is-open");
    launcher.setAttribute("aria-expanded", "false");
  };

  if (launcher) launcher.addEventListener("click", () => panel.hidden ? openBot() : hideBot());
  if (closeButton) closeButton.addEventListener("click", hideBot);
  if (hintClose) hintClose.addEventListener("click", () => { hint.hidden = true; });

  const addMessage = (message, sender, linkToChannel) => {
    if (!messages) return;
    const bubble = document.createElement("div");
    bubble.className = "bot-message " + (sender === "user" ? "bot-message-user" : "bot-message-assistant");
    bubble.textContent = message;

    if (linkToChannel) {
      const link = document.createElement("a");
      link.href = channelUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "باز کردن کانال گرافتور ↗";
      bubble.appendChild(document.createElement("br"));
      bubble.appendChild(link);
    }

    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
  };

  const normalize = (value) => value.toLowerCase()
    .replace(/[\u064A\u0649]/g, "ی")
    .replace(/[\u0643]/g, "ک")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[\u200c\s]/g, "");

  const answerQuestion = (question) => {
    const q = normalize(question);

    if (/سلام|درود|خوبی|چطوری/.test(q)) {
      return { text: "سلام! من گرافتی‌ام؛ راهنمای گرافتور. درباره‌ی کانال، آموزش‌ها یا ابزارها بپرس." };
    }
    if (/گرافتور|چیه|چیست|معرفی|درباره/.test(q)) {
      return { text: "گرافتور یک کانال آموزش‌محور درباره‌ی طراحی گرافیکه. در کنارش ابزارهای طراحی و نمونه‌کارهای پوستر هم منتشر می‌کنه." };
    }
    if (/آموزش|یادگیری|درس/.test(q)) {
      return { text: "آموزش، محور اصلی محتوای گرافتوره. برای دیدن آموزش‌های منتشرشده، کانال ایتا رو باز کن.", link: true };
    }
    if (/ابزار|منبع|نرم.?افزار/.test(q)) {
      return { text: "در کنار آموزش‌ها، ابزارهای مرتبط با طراحی هم در کانال معرفی می‌شن. فهرست مطالب رو در خود کانال ببین.", link: true };
    }
    if (/پوستر|نمونه.?کار/.test(q)) {
      return { text: "نمونه‌کارهای پوستر هم از موضوعات کانال گرافتوره. برای دیدن خود طرح‌ها وارد کانال شو.", link: true };
    }
    if (/عضو|عضویت|ایتا|لینک|کانال/.test(q)) {
      return { text: "برای ورود به کانال گرافتور از لینک زیر استفاده کن.", link: true };
    }
    if (/تعداد|دنبال.?کننده|فالوئر/.test(q)) {
      return { text: "من آمار زنده‌ی دنبال‌کننده‌ها رو ندارم؛ برای عدد فعلی، خود کانال ایتا رو ببین." , link: true };
    }
    return { text: "این مورد رو دقیق نمی‌دونم و نمی‌خوام جواب ساختگی بدم. درباره‌ی معرفی گرافتور، آموزش‌ها، ابزارها و نمونه‌کارهای پوستر می‌تونم راهنمایی‌ات کنم." };
  };

  let replyTimer;
  const ask = (value) => {
    const question = value.trim();
    if (!question) return;
    openBot();
    addMessage(question, "user", false);
    if (input) input.value = "";

    const typing = document.createElement("div");
    typing.className = "bot-message bot-message-assistant";
    typing.textContent = "گرافتی داره فکر می‌کنه…";
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;

    window.clearTimeout(replyTimer);
    replyTimer = window.setTimeout(() => {
      typing.remove();
      const answer = answerQuestion(question);
      addMessage(answer.text, "assistant", Boolean(answer.link));
    }, 420);
  };

  if (form) form.addEventListener("submit", (event) => {
    event.preventDefault();
    ask(input ? input.value : "");
  });

  if (suggestions) {
    suggestions.querySelectorAll("[data-question]").forEach((button) => {
      button.addEventListener("click", () => ask(button.dataset.question || ""));
    });
  }
})();
