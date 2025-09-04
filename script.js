// slide‑in intersection observer
const observer = new IntersectionObserver(
    entries =>
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = "translateX(0)";
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.3 }
  );
  
  document.querySelectorAll(".card").forEach(el => observer.observe(el));
  