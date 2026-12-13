const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#primary-nav");

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menu.classList.remove("is-open");
}

document.querySelector(".header").classList.add("has-menu");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menu.classList.toggle("is-open", !open);
});
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});

const process = document.querySelector("[data-process]");
process.classList.add("has-tabs");
const steps = Array.from(process.querySelectorAll(".step"));
const panels = steps.map((step) => document.getElementById(step.dataset.panel));

function selectStage(index, moveFocus = false) {
  steps.forEach((step, stepIndex) => {
    const active = stepIndex === index;
    step.setAttribute("aria-selected", String(active));
    step.tabIndex = active ? 0 : -1;
    panels[stepIndex].hidden = !active;
  });
  if (moveFocus) steps[index].focus();
}

const stepList = process.querySelector(".steps");
stepList.setAttribute("role", "tablist");
stepList.setAttribute("aria-orientation", "vertical");

steps.forEach((step, index) => {
  step.setAttribute("role", "tab");
  step.setAttribute("aria-controls", panels[index].id);
  panels[index].setAttribute("role", "tabpanel");
  panels[index].tabIndex = 0;
  step.addEventListener("click", () => selectStage(index));
  step.addEventListener("keydown", (event) => {
    const next = {
      ArrowUp: (index + steps.length - 1) % steps.length,
      ArrowDown: (index + 1) % steps.length,
      Home: 0,
      End: steps.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectStage(next, true);
  });
});
selectStage(0);

const topic = document.querySelector("#topic");
const draftLink = document.querySelector("#draft-link");
const address = document.querySelector("#contact-email").textContent.trim();
const contactStatus = document.querySelector("#contact-status");
const copyEmail = document.querySelector("#copy-email");

function updateDraft() {
  const subject = `Qynera enquiry - ${topic.value}`;
  const body = topic.value === "Quantum AI research"
    ? "Hello Qynera,\n\nI’d like to discuss a Quantum AI research collaboration.\n\nResearch question: \nPotential collaboration: \n\nThank you."
    : "Hello Qynera,\n\nI’d like to discuss an evaluation.\n\nSystem or workflow: \nWhat we need to verify: \n\nThank you.";
  draftLink.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

topic.addEventListener("change", updateDraft);
document.querySelectorAll("[data-topic]").forEach((link) => {
  link.addEventListener("click", () => {
    topic.value = link.dataset.topic;
    updateDraft();
  });
});
updateDraft();

if (navigator.clipboard?.writeText) {
  copyEmail.hidden = false;
  copyEmail.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(address);
      contactStatus.textContent = "Email address copied.";
    } catch {
      contactStatus.textContent = `Email Qynera at ${address}.`;
    }
    contactStatus.hidden = false;
  });
}
