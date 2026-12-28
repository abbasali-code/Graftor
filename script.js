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
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "باز کردن منو" : "بستن منو");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", (event) => {
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  const yearElement = document.getElementById("current-year");
  if (yearElement) yearElement.textContent = String(new Date().getFullYear());

  const backToTop = document.querySelector(".back-to-top");
  const updateScrollUi = () => {
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 560);
  };
  window.addEventListener("scroll", updateScrollUi, { passive: true });
  updateScrollUi();

  const revealItems = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Grafti chatbot: intentionally answers only from the channel details provided.
  const bot = document.getElementById("graftor-bot");
  const launcher = document.getElementById("bot-launcher");
  const panel = document.getElementById("bot-panel");
  const hint = document.getElementById("bot-hint");
  const closeBot = document.querySelector(".bot-close");
  const closeHint = document.querySelector(".bot-hint-close");
  const form = document.getElementById("bot-form");
  const input = document.getElementById("bot-input");
  const messages = document.getElementById("bot-messages");
  const suggestions = document.getElementById("bot-suggestions");
  const channelUrl = "https://web.eitaa.com/#@Geraf_Tor_ir";

  const openBot = () => {
    if (!bot || !panel || !launcher) return;
    panel.hidden = false;
    bot.classList.add("is-open");
    launcher.setAttribute("aria-expanded", "true");
    if (hint) hint.hidden = true;
    if (input) input.focus();
  };

  const hideBot = () => {
    if (!bot || !panel || !launcher) return;
    panel.hidden = true;
    bot.classList.remove("is-open");
    launcher.setAttribute("aria-expanded", "false");
  };

  if (launcher) launcher.addEventListener("click", () => panel.hidden ? openBot() : hideBot());
  if (closeBot) closeBot.addEventListener("click", hideBot);
  if (closeHint) closeHint.addEventListener("click", () => { hint.hidden = true; });

  const addMessage = (text, sender = "assistant", withChannelLink = false) => {
    if (!messages) return;
    const bubble = document.createElement("div");
    bubble.className = "bot-message " + (sender === "user" ? "bot-message-user" : "bot-message-assistant");
    bubble.textContent = text;

    if (withChannelLink) {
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

  const normalize = (value) => value
    .toLowerCase()
    .replace(/[\u064A\u0649]/g, "ی")
    .replace(/[\u0643]/g, "ک")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[\u200c\s]/g, "");

  const getAnswer = (question) => {
    const q = normalize(question);

    if (/سلام|درود|خوبی|چطوری/.test(q)) {
      return { text: "سلام به روی ماهت! 🤖💙 من گرافتی‌ام؛ راهنمای کوچولوی گرافتور. درباره کانال، آموزش‌ها یا ابزارها بپرس." };
    }
    if (/گرافتور|چیست|چیه|معرفی|درباره/.test(q)) {
      return { text: "گرافتور یک کانال آموزش‌محور در زمینه طراحی گرافیکه. طبق توضیح معرفی کانال، تمرکز اصلیش روی آموزش‌های گرافیکه و در کنارش ابزارها و نمونه‌کارهای پوستر هم منتشر می‌کنه." };
    }
    if (/آموزش|یادگیری|یادبگیر|درس/.test(q)) {
      return { text: "بخش اصلی محتوای گرافتور آموزش گرافیکه. برای دیدن آموزش‌های منتشرشده، بهتره مستقیم کانال ایتا رو بررسی کنی." , link: true };
    }
    if (/ابزار|منبع|نرم‌افزار|نرم افزار/.test(q)) {
      return { text: "در کنار آموزش‌ها، ابزارهای مرتبط با طراحی هم توی گرافتور معرفی می‌شن. برای دیدن معرفی‌های واقعی و جدید، کانال رو باز کن." , link: true };
    }
    if (/پوستر|نمونه‌کار|نمونه کار|کارها/.test(q)) {
      return { text: "آره! طبق توضیحی که از کانال دادی، نمونه‌کارهای پوستر هم منتشر می‌شن. من خودِ پست‌ها رو اینجا نمی‌بینم؛ برای دیدن طرح‌ها باید وارد کانال بشی." , link: true };
    }
    if (/عضو|عضویت|ایتا|لینک|کانال/.test(q)) {
      return { text: "برای دیدن کانال گرافتور و دنبال کردن آموزش‌ها، از این لینک وارد ایتا شو:" , link: true };
    }
    if (/تعداد|دنبال.?کننده|فالوئر/.test(q)) {
      return { text: "طبق اطلاعاتی که از مدیر سایت دارم، کانال حدود ۱۲۰۰ دنبال‌کننده داشته. این عدد تقریبیه و ممکنه تغییر کرده باشه." };
    }
    if (/قیمت|هزینه|دوره|ثبت.?نام|کلاس|مدرس/.test(q)) {
      return { text: "درباره دوره‌ها، قیمت‌ها یا ثبت‌نام اطلاعات تأییدشده‌ای ندارم؛ نمی‌خوام چیزی رو از خودم بسازم! 😅 بهتره اطلاعیه‌های خود کانال رو بررسی کنی.", link: true };
    }

    return { text: "اِمم... این یکی رو دقیق نمی‌دونم! 😅 من فعلاً فقط درباره معرفی گرافتور، آموزش‌های گرافیک، ابزارها، نمونه‌کارهای پوستر و راه عضویت اطلاعات دارم." };
  };

  let replyTimer;
  const askBot = (question) => {
    const cleaned = question.trim();
    if (!cleaned) return;
    openBot();
    addMessage(cleaned, "user");
    if (input) input.value = "";

    const typing = document.createElement("div");
    typing.className = "bot-message bot-message-assistant bot-typing";
    typing.setAttribute("aria-label", "گرافتی در حال نوشتن است");
    typing.innerHTML = "<i></i><i></i><i></i>";
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;

    window.clearTimeout(replyTimer);
    replyTimer = window.setTimeout(() => {
      typing.remove();
      const answer = getAnswer(cleaned);
      addMessage(answer.text, "assistant", Boolean(answer.link));
    }, 520);
  };

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      askBot(input ? input.value : "");
    });
  }

  if (suggestions) {
    suggestions.querySelectorAll("button[data-question]").forEach((button) => {
      button.addEventListener("click", () => askBot(button.dataset.question || ""));
    });
  }
})();
