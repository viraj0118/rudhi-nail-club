const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "×" : "☰";
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.textContent = "☰";
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !navigation?.classList.contains("open")) return;
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  menuButton.textContent = "☰";
  menuButton.focus();
});

const yearEl=document.getElementById("year"); if(yearEl) yearEl.textContent = new Date().getFullYear();
// Google Ads IDs (the Google tag itself is in each page's <head>)
const GOOGLE_ADS_ID = "AW-18360990555";
// Label from the Google Ads "Contact" conversion action (added 2026-12-27)
const WHATSAPP_LABEL = "xT3UCNedxtUdENv2mbNE";

// Count a conversion when someone taps a WhatsApp link
document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
  link.addEventListener("click", () => {
    if (!WHATSAPP_LABEL) return;
    gtag("event", "conversion", { send_to: GOOGLE_ADS_ID + "/" + WHATSAPP_LABEL });
  });
});


// GA4 interaction events, sent straight to Google Analytics
function pushAnalyticsEvent(eventName, parameters = {}) {
  gtag("event", eventName, {
    send_to: "G-2CBHEJ8T1N",
    ...parameters,
    page_path: window.location.pathname
  });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link) return;

  const href = link.getAttribute("href") || "";
  const label = (link.textContent || link.getAttribute("aria-label") || "").trim().slice(0, 100);
  const isWhatsApp = /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href);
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


  const formRoutes = {
    "/book/": "booking_form_click",
    "/course-enquiry/": "course_enquiry_click",
    "/apply/": "job_application_click",
    "/form/": "feedback_form_click",
    "/review/": "google_review_click",
    "/rate-card/": "rate_card_click"
  };
  // Resolve relative links such as "../book/" before matching
  const target = new URL(href, window.location.href);
  if (target.hash === "#prices") pushAnalyticsEvent("rate_card_click", { link_url: href, link_text: label });
  const formEvent = target.origin === window.location.origin
    ? formRoutes[target.pathname.replace(/\/?$/, "/")]
    : undefined;
  if (formEvent) {
    pushAnalyticsEvent(formEvent, { link_url: href, link_text: label });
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

// Gallery: tap to enlarge, and a shorter grid on phones
const lightbox = document.querySelector(".lightbox");
if (lightbox) {
  const bigImage = lightbox.querySelector("img");
  const title = lightbox.querySelector("p");
  const ask = lightbox.querySelector("a");
  document.querySelectorAll(".photo-open").forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.querySelector("img");
      const name = button.closest("figure").querySelector("figcaption").textContent;
      bigImage.src = image.getAttribute("src");
      bigImage.alt = image.alt;
      title.textContent = name;
      ask.href = "https://wa.me/919699020502?text=" +
        encodeURIComponent(`Hi Rudhi Nail Club, I'd like to book the "${name}" design from your website.`);
      lightbox.showModal();
    });
  });
  lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  const grid = document.querySelector("#gallery .photo-grid");
  const more = document.querySelector(".gallery-more");
  grid.classList.add("collapsed");
  more.hidden = false;
  more.addEventListener("click", () => {
    grid.classList.remove("collapsed");
    more.hidden = true;
  });
}
