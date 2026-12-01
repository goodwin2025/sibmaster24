document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("leadForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const details = document.getElementById("details").value.trim();

    if (!name || !phone || !service) {
      form.reportValidity();
      return;
    }

    const message = [
      "Здравствуйте! Хочу оставить заявку сантехнику.",
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      `Что нужно сделать: ${service}`,
      details ? `Адрес и подробности: ${details}` : ""
    ].filter(Boolean).join("\n");

    const whatsappUrl = `https://wa.me/79232009010?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
});
