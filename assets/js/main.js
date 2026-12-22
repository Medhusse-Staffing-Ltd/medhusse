// ===== Medhusse Staffing Solutions: site script =====

// Company email address (also shown in index.html).
const CONTACT_EMAIL = "contact@medhusse.com";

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

// Emails opened by the enquiry buttons. Edit the text here to change what is asked.
const EMAIL_TEMPLATES = {
  employer: {
    subject: "Hiring enquiry",
    lines: [
      "Name:",
      "Organisation:",
      "Role(s) needed:",
      "Number of people:",
      "Engagement type (freelance / contract / permanent):",
      "Start date:",
      "Other details:",
    ],
  },
  candidate: {
    subject: "Job application",
    lines: [
      "Name:",
      "Phone:",
      "Role / skills:",
      "Years of experience:",
      "Engagement type (freelance / contract / permanent):",
      "Available from:",
      "",
      "(Please attach your CV)",
    ],
  },
};

// Encoded subject and body; email line breaks must be CRLF (RFC 6068)
const encodeTemplate = (name) => {
  const { subject, lines } = EMAIL_TEMPLATES[name];
  return { subject: encodeURIComponent(subject), body: encodeURIComponent(lines.join("\r\n")) };
};

// Main buttons: open the visitor's default email app
document.querySelectorAll("[data-email-template]").forEach((a) => {
  const { subject, body } = encodeTemplate(a.dataset.emailTemplate);
  a.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

// Gmail links: for visitors who have no email app set up
document.querySelectorAll("[data-gmail-template]").forEach((a) => {
  const { subject, body } = encodeTemplate(a.dataset.gmailTemplate);
  a.href =
    "https://mail.google.com/mail/?view=cm&fs=1" +
    `&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${subject}&body=${body}`;
});
