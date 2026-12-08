// Replace the placeholder details below with your real public links.
const PORTFOLIO = {
  email: "YOUR_EMAIL@example.com",
  linkedin: "https://www.linkedin.com/in/YOUR-LINKEDIN/",
  github: "https://github.com/YOUR-GITHUB/",
  resume: "assets/Kalyan-Patil-Resume.pdf"
};

const emailLink = document.querySelector("#email-link");
const linkedinLink = document.querySelector("#linkedin-link");
const githubLink = document.querySelector("#github-link");
const resumeLink = document.querySelector("#resume-link");

emailLink.href = `mailto:${PORTFOLIO.email}`;
linkedinLink.href = PORTFOLIO.linkedin;
githubLink.href = PORTFOLIO.github;
resumeLink.href = PORTFOLIO.resume;

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
