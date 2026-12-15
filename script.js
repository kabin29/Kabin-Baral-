// Dynamic interactions for Kabin Baral's portfolio CV

// Rotating role text
const roleElement = document.getElementById("typedText");
const roles = ["Data Science Student", "Event Manager", "Business Executive"];
let roleIndex = 0;
let letterIndex = roles[0].length;
let deleting = true;

function typeRole() {
  if (!roleElement) return;
  const current = roles[roleIndex];

  if (deleting) {
    letterIndex--;
    roleElement.textContent = current.slice(0, Math.max(0, letterIndex));
    if (letterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 350);
      return;
    }
  } else {
    const next = roles[roleIndex];
    letterIndex++;
    roleElement.textContent = next.slice(0, letterIndex);
    if (letterIndex >= next.length) {
      deleting = true;
      setTimeout(typeRole, 1500);
      return;
    }
  }
  setTimeout(typeRole, deleting ? 45 : 85);
}
setTimeout(typeRole, 1800);

// Theme toggle with local storage
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("kabin-cv-theme");
if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
if (themeToggle) {
  themeToggle.textContent = savedTheme === "dark" ? "☀" : "☾";
  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("kabin-cv-theme", nextTheme);
    themeToggle.textContent = nextTheme === "dark" ? "☀" : "☾";
  });
}

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));
}

// Reveal sections as they enter the viewport
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Current year in footer
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
