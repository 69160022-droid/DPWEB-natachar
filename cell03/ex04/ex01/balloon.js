const balloon = document.getElementById("balloon");
const colors = ["red", "green", "blue"];
const MIN_SIZE = 200;
const MAX_SIZE = 420;

let size = MIN_SIZE;
let colorIndex = 0;

function render() {
  balloon.style.width = size + "px";
  balloon.style.height = size + "px";
  balloon.style.backgroundColor = colors[colorIndex];
}

balloon.addEventListener("click", function () {
  size += 10;
  colorIndex = (colorIndex + 1) % colors.length;
  if (size > MAX_SIZE) {
    size = MIN_SIZE;
    colorIndex = 0;
  }
  render();
});

balloon.addEventListener("mouseleave", function () {
  if (size > MIN_SIZE) {
    size = Math.max(MIN_SIZE, size - 5);
  }
  colorIndex = (colorIndex - 1 + colors.length) % colors.length;
  render();
});
