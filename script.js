// I.T_Buddy website settings
// Replace the sample number with your WhatsApp number in international format.
// Example for India: 919876543210 (country code + number, no +, spaces or dashes).
const WHATSAPP_NUMBER = "916364240244";
const WHATSAPP_MESSAGE = "Hi I.T_Buddy, I would like to enquire about your IT services.";

const whatsappLink = document.getElementById("whatsapp-link");
if (whatsappLink) {
  if (WHATSAPP_NUMBER.includes("X")) {
    whatsappLink.href = "https://wa.me/";
    whatsappLink.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Please add your WhatsApp Business number in script.js before publishing.");
    });
  } else {
    whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  }
}

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const header = document.querySelector(".site-header");
menuButton?.addEventListener("click", () => {
  const open = header.classList.toggle("nav-open");
  menuButton.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("nav a").forEach(link => link.addEventListener("click", () => {
  header.classList.remove("nav-open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
