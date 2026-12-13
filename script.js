const items = document.querySelectorAll(".menu .item");
const colors = ["#ff3d7f", "#c84dff", "#2ec4c4", "#3ddc6e", "#ffb52e", "#3d8bff"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let step = 0;

function render() {
  const active = step % items.length;
  const pass = Math.floor(step / items.length);

  items.forEach((item, i) => {
    item.style.setProperty("--glow", colors[(i + pass) % colors.length]);
    item.classList.toggle("is-lit", i === active);
  });
}

if (items.length && !reduceMotion) {
  render();
  setInterval(() => {
    step += 1;
    render();
  }, 2000);
}
