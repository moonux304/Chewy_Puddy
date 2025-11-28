// Simple UI behavior: toggle mobile nav and set year
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("show"));
  }

  // set year in footer
  const y = new Date().getFullYear();
  const el = document.getElementById("year");
  if (el) el.textContent = y;

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target)
          target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Scroll Animations
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Cursor Trail Effect
  let lastTime = 0;
  const colors = ["#ff6fa3", "#ffd6e7", "#fff0f6", "#ffc2d1", "#ff9eb5"];

  document.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastTime < 40) return; // Throttle to avoid too many elements
    lastTime = now;

    const trail = document.createElement("div");
    trail.classList.add("cursor-trail");
    document.body.appendChild(trail);

    // Random properties
    const size = Math.random() * 12 + 8; // 8px to 20px
    const color = colors[Math.floor(Math.random() * colors.length)];

    trail.style.width = `${size}px`;
    trail.style.height = `${size}px`;
    trail.style.background = color;
    trail.style.left = `${e.clientX}px`;
    trail.style.top = `${e.clientY}px`;

    // Cleanup
    setTimeout(() => {
      trail.remove();
    }, 800);
  });
});
