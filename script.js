const reveals = document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

reveals.forEach((reveal) => {
  observer.observe(reveal);
});

const sections = document.querySelectorAll("section, .home");
const navLinks = document.querySelectorAll("header nav li a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  hamburger.classList.toggle("toggle");
});

const darkModeToggle = document.querySelector(".dark-mode-toggle");
const darkModeIcon = document.getElementById("darkModeIcon");

darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // schimbă icon
  if (document.body.classList.contains("dark-mode")) {
    darkModeIcon.classList.replace("fa-moon", "fa-sun");
  } else {
    darkModeIcon.classList.replace("fa-sun", "fa-moon");
  }
});
