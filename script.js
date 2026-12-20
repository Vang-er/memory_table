const glass = document.getElementById("glass");
const speed = 10;
let dragging = false;
let xoffset;
let yoffset;
glass.addEventListener("pointerdown", (e) => {
  dragging = true;
  xoffset = e.clientX - glass.offsetLeft;
  yoffset = e.clientY - glass.offsetTop;
  glass.setPointerCapture(e.pointerId);
});
glass.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  glass.style.left = `${e.clientX - xoffset}px`;
  glass.style.left = `${e.clientY - yoffset}px`;
});
glass.addEventListener("pointerup", (e) => {
  dragging = false;
});
glass.addEventListener("pointercancel", (e) => {
  dragging = false;
});
document.addEventListener("keydown", (e) => {
  let x = glass.offsetLeft;
  let y = glass.offsetTop;
  switch (e.key) {
    case "ArrowUp":
      y -= speed;
      break;
    case "ArrowDown":
      y += speed;
      break;
    case "ArrowLeft":
      x -= speed;
      break;
    case "ArrowRight":
      x += speed;
      break;
    default:
      return;
  }
  e.preventDefault();
  glass.style.left = `${x}px`;
  glass.style.top = `${y}px`;
});
