const refs = {
  nameInput: document.querySelector("#name-input"),
  nameOutput: document.querySelector("#name-output"),
};

refs.nameInput.addEventListener("input", changeName);

function changeName() {
  if (refs.nameInput.value.trim().length !== 0) {
    refs.nameOutput.textContent = refs.nameInput.value.trim();
  } else {
    refs.nameOutput.textContent = "Anonymous";
  }
}
