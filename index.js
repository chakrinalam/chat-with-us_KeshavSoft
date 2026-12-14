const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");

const successMessage = document.getElementById("successMessage");

const nameError = document.getElementById("nameError");

const emailError = document.getElementById("emailError");

const phoneError = document.getElementById("phoneError");

const messageError = document.getElementById("messageError");

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(email);
}

function validatePhone(phone) {
  const regex = /^[0-9]{10}$/;

  return regex.test(phone);
}

function resetErrors() {
  nameError.style.display = "none";
  emailError.style.display = "none";
  phoneError.style.display = "none";
  messageError.style.display = "none";
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  resetErrors();

  let valid = true;

  const name = nameInput.value.trim();

  const email = emailInput.value.trim();

  const phone = phoneInput.value.trim();

  const message = messageInput.value.trim();

  if (name === "") {
    nameError.style.display = "block";
    valid = false;
  }

  if (!validateEmail(email)) {
    emailError.style.display = "block";
    valid = false;
  }

  if (!validatePhone(phone)) {
    phoneError.style.display = "block";
    valid = false;
  }

  if (message === "") {
    messageError.style.display = "block";
    valid = false;
  }

  if (valid) {
    successMessage.style.display = "block";

    form.reset();

    setTimeout(() => {
      successMessage.style.display = "none";
    }, 4000);
  }
});
