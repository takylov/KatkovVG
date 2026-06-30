const menuButton = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-nav-links]");

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });
}

const forms = document.querySelectorAll("[data-whatsapp-form]");
const whatsappNumber = "77010700093";

forms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const birthYear = String(data.get("birthYear") || "").trim();
    const message = String(data.get("message") || "").trim();

    const text = [
      "Здравствуйте! Хочу записать ребенка в футбольную школу им. Каткова В.Г.",
      name ? `Имя родителя: ${name}` : "",
      phone ? `Телефон: ${phone}` : "",
      birthYear ? `Год рождения ребенка: ${birthYear}` : "",
      message ? `Комментарий: ${message}` : ""
    ].filter(Boolean).join("\n");

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
});
