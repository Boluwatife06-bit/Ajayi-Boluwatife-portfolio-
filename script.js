// Update the contact details below before publishing.
const CONTACT = {
  email: "boluwatife06-bit@proton.me",
  linkedin: "https://ng.linkedin.com/in/boluwatife-ajayi-aa4874403",
  github: "https://github.com/Boluwatife06-bit/"
};

document.getElementById("year").textContent = new Date().getFullYear();

const emailLink = document.getElementById("email-link");
emailLink.href = `mailto:${CONTACT.email}`;
const linkedinLink = document.getElementById("linkedin-link");
const githubLink = document.getElementById("github-link");
linkedinLink.href = CONTACT.linkedin;
githubLink.href = CONTACT.github;

// Keep placeholder social links from navigating until real URLs are added.
[linkedinLink, githubLink].forEach(link => {
  link.addEventListener("click", event => {
    if (link.href.endsWith("/your-profile") || link.href.endsWith("/your-username")) {
      event.preventDefault();
      alert("Add your real profile URL in script.js before publishing this portfolio.");
    }
  });
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
