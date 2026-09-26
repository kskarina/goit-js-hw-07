const refs = {
  loginForm: document.querySelector(".login-form"),
  loginFormInputs: document.querySelectorAll(".login-form input"),
};

refs.loginForm.addEventListener("submit", onLoginFormSubmit);

function onLoginFormSubmit(event) {
  event.preventDefault();

  const { email, password } = refs.loginForm.elements;

  if (email.value.trim() === "" || password.value.trim() === "") {
    alert("All form fields must be filled in");
  } else {
    const inputs = {
      email: email.value.trim(),
      password: password.value.trim(),
    };

    console.log(inputs);

    refs.loginForm.reset();
  }
}
