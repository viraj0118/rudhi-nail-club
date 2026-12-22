const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "×" : "☰";
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.textContent = "☰";
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !navigation.classList.contains("open")) return;
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  menuButton.textContent = "☰";
  menuButton.focus();
});

document.getElementById("year").textContent = new Date().getFullYear();
// Google Ads tag
const GOOGLE_ADS_ID = "AW-18360990555";
// Paste the label from your Google Ads conversion action between the quotes
const WHATSAPP_LABEL = "";

window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
gtag("js", new Date());
gtag("config", GOOGLE_ADS_ID);

const googleTag = document.createElement("script");
googleTag.async = true;
googleTag.src = "https://www.googletagmanager.com/gtag/js?id=" + GOOGLE_ADS_ID;
document.head.appendChild(googleTag);

// Count a conversion when someone taps a WhatsApp link
document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
  link.addEventListener("click", () => {
    if (!WHATSAPP_LABEL) return;
    gtag("event", "conversion", { send_to: GOOGLE_ADS_ID + "/" + WHATSAPP_LABEL });
  });
});
