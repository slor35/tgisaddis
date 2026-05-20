const sectionIds = [
  "overview",
  "orchestrator",
  "connectors",
  "experts",
  "fusion",
  "reconciliation",
  "presenter",
];

const links = new Map(
  [...document.querySelectorAll(".step")].map((link) => [
    link.getAttribute("href").slice(1),
    link,
  ])
);

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    links.forEach((link) => link.classList.remove("active"));
    links.get(visible.target.id)?.classList.add("active");
  },
  {
    rootMargin: "-20% 0px -60% 0px",
    threshold: [0.1, 0.25, 0.5],
  }
);

sectionIds
  .map((id) => document.getElementById(id))
  .filter(Boolean)
  .forEach((section) => observer.observe(section));
