const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("enquiry-form");
form?.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent("Uvanetra website enquiry");
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nInterested in: ${data.get("interest")}\nMessage: ${data.get("message") || "Not provided"}`
  );
  document.getElementById("form-status").textContent = "Your email app should open with the enquiry details. Please send the email to complete your enquiry.";
  window.location.href = `mailto:gowni06042002@gmail.com?subject=${subject}&body=${body}`;
});

// Replace this with Uvanetra's verified WhatsApp number before launch.
// Use international format without +, spaces or punctuation, e.g. 919876543210.
const WHATSAPP_NUMBER = "917671867019";
const whatsapp = document.getElementById("whatsapp-link");
if (WHATSAPP_NUMBER) {
  whatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Uvanetra, I would like to know more about your services.")}`;
  whatsapp.target = "_blank";
  whatsapp.rel = "noopener";
} else {
  whatsapp.href = "#contact";
}
