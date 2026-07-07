document.getElementById("year").textContent = new Date().getFullYear();

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const trailPath = document.getElementById("trailPath");
if (trailPath && !prefersReducedMotion) {
  const length = trailPath.getTotalLength();
  trailPath.style.strokeDasharray = `${length}`;
  trailPath.style.strokeDashoffset = `${length}`;
  requestAnimationFrame(() => {
    trailPath.style.transition = "stroke-dashoffset 2.4s ease-out";
    trailPath.style.strokeDashoffset = "0";
  });
}

function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const prefix = el.dataset.prefix || "";
  const suffix = el.dataset.suffix || "";
  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    el.textContent = `${prefix}${value.toFixed(decimals)}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
    }
  }

  if (prefersReducedMotion) {
    el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
  } else {
    requestAnimationFrame(tick);
  }
}

const counterEls = document.querySelectorAll(".metric-card__value");
const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);
counterEls.forEach((el) => counterObserver.observe(el));

const revealTargets = document.querySelectorAll(".timeline__item, .skill, .metric-card");
revealTargets.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(16px)";
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

if (!prefersReducedMotion) {
  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => {
    el.style.opacity = "1";
    el.style.transform = "none";
  });
}