const refs = {
  changeColorButton: document.querySelector(".change-color"),
  colorName: document.querySelector(".color"),
};

refs.changeColorButton.addEventListener("click", onBodyChangeColor);

function onBodyChangeColor() {
  const randomColor = getRandomHexColor();
  document.querySelector("body").style.backgroundColor = randomColor;
  refs.colorName.textContent = randomColor;
}

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
