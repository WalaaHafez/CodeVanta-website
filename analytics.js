// Google Analytics 4 for codevanta.tech
// One file, loaded by every page, so the ID lives in one place.
const GA_ID = "G-XXXXXXXXXX"; // replace with the Measurement ID from Google Analytics

(function () {
  if (!GA_ID || GA_ID.includes("XXXX")) return; // not configured yet

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", GA_ID);

  // Count every click on a WhatsApp link (floating button, contact links).
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href*="wa.me"]');
    if (!link) return;
    gtag("event", "whatsapp_click", {
      link_location: link.className || link.textContent.trim().slice(0, 40),
      page_path: location.pathname,
    });
  });

  // Count contact-form submissions that open WhatsApp.
  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", () => {
    const d = new FormData(form);
    const filled = ["name", "business", "service"].every((k) => (d.get(k) || "").toString().trim());
    if (filled) gtag("event", "generate_lead", { method: "contact_form" });
  });
})();
