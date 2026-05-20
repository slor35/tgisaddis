const pages = {
  discover: {
    name: "Discover",
    subtitle: "Sources, coverage, gaps",
    action: "Proceed to Analysis",
    next: "analyze",
    color: "discover",
  },
  analyze: {
    name: "Analyze",
    subtitle: "Maps, scorecards, options",
    action: "Proceed to Synthesis",
    next: "synthesize",
    color: "analyze",
  },
  synthesize: {
    name: "Synthesize",
    subtitle: "Findings, tensions, open questions",
    action: "Copy as analyst memo",
    next: "synthesize",
    color: "synthesize",
  },
};

const pageButtons = [...document.querySelectorAll("[data-page]")].filter(
  (element) => element.matches("button.step")
);
const pageSections = [...document.querySelectorAll(".page")];
const stageName = document.getElementById("stage-name");
const stageSubtitle = document.getElementById("stage-subtitle");
const stageColor = document.getElementById("stage-color");
const nextAction = document.getElementById("next-action");
const pinCount = document.getElementById("pin-count");

let currentPage = "discover";
let pins = 0;

function setPage(page) {
  currentPage = page;
  const meta = pages[page];

  pageSections.forEach((section) => {
    section.classList.toggle("is-active", section.dataset.page === page);
  });

  pageButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.page === page);
  });

  stageName.textContent = meta.name;
  stageSubtitle.textContent = meta.subtitle;
  nextAction.innerHTML = `${meta.action} <span>→</span>`;
  stageColor.className = meta.color;
}

function setTab(tabButton) {
  const page = tabButton.closest(".page");
  const tab = tabButton.dataset.tab;

  page.querySelectorAll(".tab").forEach((button) => {
    button.classList.toggle("is-active", button === tabButton);
  });

  page.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.panel === tab);
  });
}

document.addEventListener("click", (event) => {
  const step = event.target.closest("button.step[data-page]");
  if (step) {
    setPage(step.dataset.page);
    return;
  }

  const jump = event.target.closest("[data-page-jump]");
  if (jump) {
    setPage(jump.dataset.pageJump);
    return;
  }

  const tab = event.target.closest(".tab");
  if (tab) {
    setTab(tab);
    return;
  }

  const insight = event.target.closest("[data-pin]");
  if (insight) {
    insight.classList.toggle("is-pinned");
    pins += insight.classList.contains("is-pinned") ? 1 : -1;
    pinCount.textContent = pins;
  }
});

nextAction.addEventListener("click", () => {
  const next = pages[currentPage].next;
  if (next === currentPage) return;
  setPage(next);
});

setPage("discover");
