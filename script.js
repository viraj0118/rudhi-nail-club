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
// Google Ads IDs (the Google tag itself is in each page's <head>)
const GOOGLE_ADS_ID = "AW-18360990555";
// Paste the label from your Google Ads conversion action between the quotes
const WHATSAPP_LABEL = "";

// Count a conversion when someone taps a WhatsApp link
document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
  link.addEventListener("click", () => {
    if (!WHATSAPP_LABEL) return;
    gtag("event", "conversion", { send_to: GOOGLE_ADS_ID + "/" + WHATSAPP_LABEL });
  });
});

// Google Analytics: record WhatsApp and phone taps as leads
const ANALYTICS_ID = "G-2CBHEJ8T1N";
document.querySelectorAll('a[href^="https://wa.me/"], a[href^="tel:"]').forEach((link) => {
  link.addEventListener("click", () => {
    const method = link.protocol === "tel:" ? "phone" : "whatsapp";
    gtag("event", "generate_lead", { send_to: ANALYTICS_ID, method });
  });
});
