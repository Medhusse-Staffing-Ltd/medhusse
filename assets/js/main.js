// ===== Medhusse Staffing Solutions: site script =====

// TODO: set the company's real email address here (also update index.html).
const CONTACT_EMAIL = "contact@yourdomain.com";

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  })
);

// Email links (single source of truth for the address)
document.querySelectorAll("[data-email-link]").forEach((a) => {
  const subject = a.dataset.subject ? `?subject=${encodeURIComponent(a.dataset.subject)}` : "";
  a.href = `mailto:${CONTACT_EMAIL}${subject}`;
  if (a.classList.contains("email-text")) a.textContent = CONTACT_EMAIL;
});

// "Send a message" from the candidates section pre-selects the candidate option
document.querySelectorAll('[data-prefill="candidate"]').forEach((a) =>
  a.addEventListener("click", () => {
    document.getElementById("enquiry-type").value = "Candidate - looking for work";
  })
);

// Contact form
const form = document.getElementById("contact-form");
const status = form.querySelector(".form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  if (data.get("_gotcha")) return; // spam bot filled the hidden field

  // Formspree not configured yet: fall back to the visitor's email app.
  if (form.action.includes("YOUR_FORM_ID")) {
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Organisation: ${data.get("organisation") || "-"}`,
      `I am: ${data.get("enquiry_type")}`,
      `Engagement: ${data.get("engagement")}`,
      "",
      data.get("message"),
    ].join("\n");
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Website enquiry: " + data.get("enquiry_type"))}` +
      `&body=${encodeURIComponent(body)}`;
    return;
  }

  const btn = form.querySelector("button[type=submit]");
  btn.disabled = true;
  status.className = "form-status";
  status.textContent = "Sending...";
  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(res.statusText);
    form.reset();
    status.classList.add("ok");
    status.textContent = "Thank you! We will get back to you soon.";
  } catch {
    status.classList.add("err");
    status.textContent = `Sorry, something went wrong. Please email us at ${CONTACT_EMAIL}.`;
  } finally {
    btn.disabled = false;
  }
});
