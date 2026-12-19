
///////////////////////////////////////////////////////////
// Set current year
const yearEl = document.querySelector(".year");
const currentYear = new Date().getFullYear();
yearEl.textContent = currentYear;

///////////////////////////////////////////////////////////
// Make mobile navigation work

const btnNavEl = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".header");

btnNavEl.addEventListener("click", function () {
  headerEl.classList.toggle("nav-open");
});

///////////////////////////////////////////////////////////
// Smooth scrolling animation

const allLinks = document.querySelectorAll("a:link");

allLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const href = link.getAttribute("href");

    // Scroll back to top
    if (href === "#")
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    // Scroll to other links
    if (href !== "#" && href.startsWith("#")) {
      const sectionEl = document.querySelector(href);
      sectionEl.scrollIntoView({ behavior: "smooth" });
    }

    // Close mobile navigation
    if (link.classList.contains("main-nav-link"))
      headerEl.classList.toggle("nav-open");
  });
});

///////////////////////////////////////////////////////////
// Sticky navigation

const sectionHeroEl = document.querySelector(".section-hero");

const obs = new IntersectionObserver(
  function (entries) {
    const ent = entries[0];

    if (ent.isIntersecting === false) {
      document.body.classList.add("sticky");
    }

    if (ent.isIntersecting === true) {
      document.body.classList.remove("sticky");
    }
  },
  {
    // In the viewport
    root: null,
    threshold: 0,
    rootMargin: "-80px",
  }
);
obs.observe(sectionHeroEl);

///////////////////////////////////////////////////////////
// Fixing flexbox gap property missing in some Safari versions
function checkFlexGap() {
  var flex = document.createElement("div");
  flex.style.display = "flex";
  flex.style.flexDirection = "column";
  flex.style.rowGap = "1px";

  flex.appendChild(document.createElement("div"));
  flex.appendChild(document.createElement("div"));

  document.body.appendChild(flex);
  var isSupported = flex.scrollHeight === 1;
  flex.parentNode.removeChild(flex);

  if (!isSupported) document.body.classList.add("no-flexbox-gap");
}
checkFlexGap();


///////////////////////////////////////////////////////////
// CTA form (demo only — no backend, nothing is sent or stored)
const ctaForm = document.querySelector(".cta-form");
if (ctaForm) {
  ctaForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const status = ctaForm.querySelector(".form-status");
    const name = ctaForm.querySelector("#full-name").value.trim();
    const email = ctaForm.querySelector("#email").value.trim();
    const source = ctaForm.querySelector("#select-where").value;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !emailOk || !source) {
      status.textContent = translations[currentLang].formError;
      status.classList.add("form-status--error");
      return;
    }
    status.classList.remove("form-status--error");
    status.textContent = translations[currentLang].formThanks.replace("{name}", name);
    ctaForm.reset();
  });
}

///////////////////////////////////////////////////////////
// Language switcher EN / DE / AR (main UI text)
const translations = {
  en: {
    navHow: "How it works", navMeals: "Meals", navTest: "Testimonials",
    navPrice: "Pricing", navTry: "Try for free",
    heroTitle: "A healthy meal delivered to your door, every single day",
    heroDesc: "The smart 365-days-per-year food subscription that will make you eat healthy again. Tailored to your personal tastes and nutritional needs.",
    startEating: "Start eating well", learnMore: "Learn more ↓",
    delivered: "250,000+ meals delivered last year!",
    featured: "As featured in",
    subHow: "HOW IT WORKS", howTitle: "Your daily dose of health in 3 simple steps",
    subMeals: "MEALS", mealsTitle: "M&Nfood AI chooses from 5,000+ recipes",
    subTest: "TESTIMONIALS", testTitle: "Once you try it, you can't go back",
    subPrice: "PRICING", priceTitle: "Eating well without breaking the bank",
    planStarter: "STARTER", planComplete: "COMPLETE",
    ctaTitle: "Get your first meal for free!",
    ctaText: "Healthy, tasty and hassle-free meals are waiting for you. Start eating well today. You can cancel or pause anytime. And the first meal is on us!",
    formName: "Full Name", formEmail: "Email address",
    formWhere: "Where did you hear from us?",
    formChoose: "Please choose one option:", formBtn: "Sign up now",
    formError: "Please add your name, a valid email address, and where you heard about us.",
    formThanks: "Thanks, {name}! This is a demo form, so nothing was sent or stored.",
  },
  de: {
    navHow: "So funktioniert es", navMeals: "Gerichte", navTest: "Erfahrungen",
    navPrice: "Preise", navTry: "Kostenlos testen",
    heroTitle: "Eine gesunde Mahlzeit an deine Tür geliefert, jeden Tag",
    heroDesc: "Das smarte Essens-Abo für 365 Tage im Jahr, mit dem du wieder gesund isst. Abgestimmt auf deinen Geschmack und deine Ernährungsbedürfnisse.",
    startEating: "Gesund essen starten", learnMore: "Mehr erfahren ↓",
    delivered: "250.000+ Mahlzeiten im letzten Jahr geliefert!",
    featured: "Bekannt aus",
    subHow: "SO FUNKTIONIERT ES", howTitle: "Deine tägliche Portion Gesundheit in 3 einfachen Schritten",
    subMeals: "GERICHTE", mealsTitle: "M&Nfood AI wählt aus über 5.000 Rezepten",
    subTest: "ERFAHRUNGEN", testTitle: "Einmal probiert, willst du nicht mehr zurück",
    subPrice: "PREISE", priceTitle: "Gut essen, ohne das Budget zu sprengen",
    planStarter: "STARTER", planComplete: "COMPLETE",
    ctaTitle: "Deine erste Mahlzeit ist kostenlos!",
    ctaText: "Gesunde, leckere und unkomplizierte Mahlzeiten warten auf dich. Starte noch heute. Jederzeit pausieren oder kündigen. Die erste Mahlzeit geht auf uns!",
    formName: "Vollständiger Name", formEmail: "E-Mail-Adresse",
    formWhere: "Woher kennst du uns?",
    formChoose: "Bitte eine Option wählen:", formBtn: "Jetzt anmelden",
    formError: "Bitte Name, gültige E-Mail-Adresse und Quelle angeben.",
    formThanks: "Danke, {name}! Dies ist ein Demo-Formular, es wurde nichts gesendet oder gespeichert.",
  },
  ar: {
    navHow: "كيف يعمل", navMeals: "الوجبات", navTest: "آراء العملاء",
    navPrice: "الأسعار", navTry: "جرّب مجاناً",
    heroTitle: "وجبة صحية تصل إلى بابك، كل يوم",
    heroDesc: "اشتراك الطعام الذكي على مدار 365 يوماً في السنة، يجعلك تأكل صحياً من جديد، ومصمم حسب ذوقك واحتياجاتك الغذائية.",
    startEating: "ابدأ الأكل الصحي", learnMore: "اعرف المزيد ↓",
    delivered: "أكثر من 250,000 وجبة تم توصيلها العام الماضي!",
    featured: "كما ظهرنا في",
    subHow: "كيف يعمل", howTitle: "جرعتك اليومية من الصحة في 3 خطوات بسيطة",
    subMeals: "الوجبات", mealsTitle: "ذكاء M&Nfood يختار من أكثر من 5,000 وصفة",
    subTest: "آراء العملاء", testTitle: "بمجرد أن تجربه، لن تعود للوراء",
    subPrice: "الأسعار", priceTitle: "كل جيداً دون أن ترهق ميزانيتك",
    planStarter: "الأساسية", planComplete: "الكاملة",
    ctaTitle: "احصل على وجبتك الأولى مجاناً!",
    ctaText: "وجبات صحية ولذيذة وبدون عناء بانتظارك. ابدأ الأكل الجيد اليوم. يمكنك الإلغاء أو الإيقاف المؤقت في أي وقت. والوجبة الأولى علينا!",
    formName: "الاسم الكامل", formEmail: "البريد الإلكتروني",
    formWhere: "من أين سمعت عنا؟",
    formChoose: "يرجى اختيار خيار واحد:", formBtn: "سجّل الآن",
    formError: "يرجى إدخال الاسم وبريد إلكتروني صحيح ومن أين سمعت عنا.",
    formThanks: "شكراً، {name}! هذا نموذج تجريبي، فلم يتم إرسال أو حفظ أي شيء.",
  },
};
let currentLang = "en";
function applyLanguage(lang) {
  if (!translations[lang]) lang = "en";
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const text = translations[lang][el.dataset.i18n];
    if (text) el.textContent = text;
  });
  document.querySelectorAll(".lang-switch button").forEach(function (btn) {
    btn.classList.toggle("lang-active", btn.dataset.lang === lang);
    btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
  });
  try { localStorage.setItem("mnfood-lang", lang); } catch (e) {}
}
document.querySelectorAll(".lang-switch button").forEach(function (btn) {
  btn.addEventListener("click", function () { applyLanguage(btn.dataset.lang); });
});
let savedLang = "en";
try { savedLang = localStorage.getItem("mnfood-lang") || "en"; } catch (e) {}
const urlLang = new URLSearchParams(location.search).get("lang");
if (urlLang && translations[urlLang]) savedLang = urlLang;
applyLanguage(savedLang);
