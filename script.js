const stage = document.querySelector(".stage");
const menu = document.querySelector(".menu");
const projects = document.querySelector(".projects");
const openButton = document.querySelector(".open-projects");
const returnButton = document.querySelector(".return");
const projectsTitle = document.querySelector(".projects__title");
const colors = ["#ff3d7f", "#c84dff", "#2ec4c4", "#3ddc6e", "#ffb52e", "#3d8bff", "#ff6b4a"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let step = 0;
let timer;

function visibleItems() {
  return stage.classList.contains("is-projects")
    ? projects.querySelectorAll(".card, .item")
    : menu.querySelectorAll(".item");
}

function render() {
  document.querySelectorAll(".is-lit").forEach((el) => el.classList.remove("is-lit"));
  const items = visibleItems();
  const active = step % items.length;
  const pass = Math.floor(step / items.length);

  items.forEach((item, i) => {
    item.style.setProperty("--glow", colors[(i + pass) % colors.length]);
    item.classList.toggle("is-lit", i === active);
  });
}

function restartClock() {
  clearInterval(timer);
  step = 0;
  if (reduceMotion) return;
  render();
  timer = setInterval(() => {
    step += 1;
    render();
  }, 2000);
}

function showProjects(open) {
  stage.classList.toggle("is-projects", open);
  menu.inert = open;
  projects.inert = !open;
  menu.setAttribute("aria-hidden", String(open));
  projects.setAttribute("aria-hidden", String(!open));
  restartClock();
  (open ? projectsTitle : openButton).focus({ preventScroll: true });
}

openButton.addEventListener("click", () => showProjects(true));
returnButton.addEventListener("click", () => showProjects(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && stage.classList.contains("is-projects")) showProjects(false);
});

restartClock();
