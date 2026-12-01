// Замените ссылку ниже на вашу персональную ссылку из профиля MAX (Профиль -> QR-код -> Скопировать ссылку)
const MAX_PROFILE_URL = "https://max.ru";

// Мобильное бургер-меню
const burgerBtn = document.getElementById("burgerBtn");
const mainNav = document.getElementById("mainNav");

if (burgerBtn && mainNav) {
  burgerBtn.addEventListener("click", function() {
    burgerBtn.classList.toggle("active");
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
      burgerBtn.classList.remove("active");
      mainNav.classList.remove("open");
    });
  });
}

// Маска ввода телефона +7 (___) ___-__-__
const phoneInput = document.getElementById("phone");
if (phoneInput) {
  phoneInput.addEventListener("input", function(e) {
    let digits = e.target.value.replace(/\D/g, "");
    if (!digits) {
      e.target.value = "";
      return;
    }
    if (digits[0] === "8" || digits[0] === "7") {
      digits = "7" + digits.slice(1);
    } else {
      digits = "7" + digits;
    }
    digits = digits.slice(0, 11);

    let formatted = "+7";
    if (digits.length > 1) formatted += " (" + digits.slice(1, 4);
    if (digits.length >= 4) formatted += ")";
    if (digits.length > 4) formatted += " " + digits.slice(4, 7);
    if (digits.length > 7) formatted += "-" + digits.slice(7, 9);
    if (digits.length > 9) formatted += "-" + digits.slice(9, 11);

    e.target.value = formatted;
  });
}

function buildMessage() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const details = document.getElementById("details").value.trim();

  return (
    "Здравствуйте! Нужен сантехник («СибМастер»).\n\n" +
    "Имя: " + name + "\n" +
    "Телефон: " + phone + "\n" +
    "Услуга: " + service + "\n" +
    "Описание задачи: " + (details || "Не указано")
  );
}

// Отправка в Telegram (@MoodShop124)
document.getElementById("leadForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const url = "https://t.me" + encodeURIComponent(buildMessage());
  window.open(url, "_blank");
});

// Отправка в MAX (копирует заявку в буфер обмена и открывает чат MAX)
document.getElementById("maxSubmit").addEventListener("click", function() {
  const form = document.getElementById("leadForm");
  if (!form.reportValidity()) return;

  const message = buildMessage();

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(message).then(function() {
      document.getElementById("copyNotice").style.display = "block";
    });
  }

  window.open(MAX_PROFILE_URL, "_blank");
});
