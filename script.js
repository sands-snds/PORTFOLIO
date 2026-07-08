/*NAVIGATION TOGGLE*/
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");
 
menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("show");
  menuBtn.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", isOpen);
});
 
// Close the mobile menu once a link is tapped
nav.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});
 
/*DARK MODE TOGGLE*/
const themeToggle = document.getElementById("themeToggle");
 
function applyTheme(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  themeToggle.textContent = isDark ? "☀️" : "🌙";
}
 
// Respect a saved preference, otherwise fall back to system preference
const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme ? savedTheme === "dark" : prefersDark);
 
themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
 
/*SKILL RATING STARS*/
document.querySelectorAll(".skill-item").forEach(item => {
  const level = Number(item.dataset.level) || 0;
  const starsEl = item.querySelector(".skill-stars");
  let starsHTML = "";
  for (let i = 1; i <= 5; i++) {
    starsHTML += `<span class="star${i <= level ? " filled" : ""}">★</span>`;
  }
  starsEl.innerHTML = starsHTML;
});
 
/*TYPING ANIMATION*/
const typedRole = document.getElementById("typedRole");
const roles = ["responsive websites.", "clean UI/UX.", "React interfaces.", "playful web experiences."];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;
 
function typeLoop() {
  const currentWord = roles[roleIndex];
 
  if (!deleting) {
    charIndex++;
    typedRole.textContent = currentWord.slice(0, charIndex);
    if (charIndex === currentWord.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIndex--;
    typedRole.textContent = currentWord.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
 
  setTimeout(typeLoop, deleting ? 45 : 90);
}
typeLoop();
 
/*DYNAMIC PROJECTS (rendered from a JS array)*/
const projects = [
  {
    tag: "Web Development",
    title: "Personal Portfolio Website",
    desc: "A responsive personal site built to showcase my profile, skills, and work, with a dark mode toggle and smooth scroll navigation.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    image: "portfolio.png",
    repo: "https://github.com/your-username/portfolio-website",
    live: "https://your-username.github.io/portfolio-website"
  },
  {
    tag: "Progressive Web Application",
    title: "SafeConnect",
    desc: "A React-based app for logging cookie and pasta recipe experiments, with searchable tags and a ratings system.",
    stack: ["React", "JavaScript", "MVC"],
    image: "https://placehold.co/600x400/E6DAFF/2E2A3B?text=Baking+Journal&font=poppins",
    repo: "https://github.com/your-username/baking-journal",
    live: "https://your-username.github.io/baking-journal"
  },
    {
    tag: "Web Development",
    title: "Starbs",
    desc: "A Starbucks web app built using HTML, CSS, and JavaScript, with a calming matcha aesthetic and interactive elements.",
    stack: ["HTML5", "CSS", "JavaScript"],
    image: "starbs.png",
    repo: "https://github.com/sands-snds/my-projectStarbs.git",
    live: "https://sands-snds.github.io/my-projectStarbs/"
  },
];
 
const projectList = document.getElementById("projectList");
 
projects.forEach((project, index) => {
  const card = document.createElement("div");
  card.className = "card project-card reveal";
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `View details for ${project.title}`);
 
  card.innerHTML = `
    <p class="project-tag">${project.tag}</p>
    <h3 class="project-title">${project.title}</h3>
    <p class="project-desc">${project.desc}</p>
    <span class="view-link">View details →</span>
  `;
 
  card.addEventListener("click", () => openModal(index));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openModal(index);
    }
  });
 
  projectList.appendChild(card);
});
 
/*MODAL POPUP*/
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalStack = document.getElementById("modalStack");
const modalRepo = document.getElementById("modalRepo");
const modalLive = document.getElementById("modalLive");
 
function openModal(index) {
  const project = projects[index];
  modalImage.src = project.image;
  modalImage.alt = `Preview of ${project.title}`;
  modalTag.textContent = project.tag;
  modalTitle.textContent = project.title;
  modalDesc.textContent = project.desc;
  modalStack.innerHTML = project.stack.map(item => `<li>${item}</li>`).join("");
  modalRepo.href = project.repo;
  modalLive.href = project.live;
  modal.setAttribute("aria-hidden", "false");
  modalClose.focus();
}
 
function closeModal() {
  modal.setAttribute("aria-hidden", "true");
}
 
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
 
/*FORM VALIDATION*/
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");
 
function setError(fieldId, message) {
  const group = document.getElementById(fieldId).closest(".form-group");
  const errorEl = document.getElementById(fieldId + "Error");
  group.classList.toggle("invalid", Boolean(message));
  errorEl.textContent = message;
}
 
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
 
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
 
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
 
  let isValid = true;
 
  if (name.length < 2) {
    setError("name", "Please enter your full name.");
    isValid = false;
  } else {
    setError("name", "");
  }
 
  if (!isValidEmail(email)) {
    setError("email", "Please enter a valid email address.");
    isValid = false;
  } else {
    setError("email", "");
  }
 
  if (message.length < 10) {
    setError("message", "Message should be at least 10 characters.");
    isValid = false;
  } else {
    setError("message", "");
  }
 
  if (!isValid) {
    formMsg.textContent = "Please fix the fields highlighted above.";
    formMsg.className = "form-msg error";
    return;
  }
 
  formMsg.textContent = "Message sent successfully! I'll get back to you soon.";
  formMsg.className = "form-msg success";
  contactForm.reset();
});
 
/*   SCROLL ANIMATION / ACTIVE NAV HIGHLIGHT*/
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
 
const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute("id");
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    }
  });
}, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
 
sections.forEach(section => spyObserver.observe(section));
 
/*REVEAL ON SCROLL*/
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
 
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
 
/*BACK TO TOP BUTTON*/
const backToTop = document.getElementById("backToTop");
 
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 500);
});
 
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
 