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


// GA4 interaction events: these are sent to GTM through the dataLayer.
// Configure matching Custom Event triggers and GA4 Event tags in GTM.
function pushAnalyticsEvent(eventName, parameters = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...parameters,
    page_path: window.location.pathname
  });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link) return;

  const href = link.getAttribute("href") || "";
  const label = (link.textContent || link.getAttribute("aria-label") || "").trim().slice(0, 100);
  const isWhatsApp = /^https?:\\/\\/(wa\\.me|api\\.whatsapp\\.com)\\//i.test(href);
  const isPhone = /^tel:/i.test(href);
  const isBookingLink = /book|appointment|enquir/i.test(label) ||
    /book|appointment/i.test(link.className || "");

  if (isWhatsApp) {
    pushAnalyticsEvent("whatsapp_click", {
      link_url: href,
      link_text: label
    });
  }

  if (isPhone) {
    pushAnalyticsEvent("phone_click", {
      link_url: href,
      link_text: label
    });
  }

  if (isBookingLink) {
    pushAnalyticsEvent("appointment_click", {
      link_url: href,
      link_text: label,
      booking_method: isWhatsApp ? "whatsapp" : (isPhone ? "phone" : "website")
    });
  }
}, true);

document.addEventListener("submit", (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;

  pushAnalyticsEvent("form_submit", {
    form_id: form.id || "",
    form_name: form.getAttribute("name") || "",
    form_action: form.getAttribute("action") || ""
  });
}, true);
