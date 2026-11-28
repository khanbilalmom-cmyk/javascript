const form = document.getElementById("myForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const errorMessage = document.getElementById("errorMessage");

let submitted = false;

// Form Submit Event
form.addEventListener("submit", function (event) {
  // Prevent Page Reload
  event.preventDefault();

  submitted = true;

  // Get Input Values
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // Task 2: Name Validation
  if (name === "") {
    errorMessage.textContent = "Name is required";
    return;
  }

  // Task 3: Email Validation
  if (!email.includes("@")) {
    errorMessage.textContent = "Invalid Email";
    return;
  }

  // Task 4: Password Length Check
  if (password.length < 6) {
    errorMessage.textContent = "Password must be at least 6 characters";
    return;
  }

  // Task 5: Clear Error Message
  errorMessage.textContent = "";

  // Success Message
  alert("Form Submitted Successfully");
});

// Task 5: Clear Error When Input Becomes Correct
function validateInputs() {
  if (!submitted) {
    return;
  }

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (name === "") {
    errorMessage.textContent = "Name is required";
  } else if (!email.includes("@")) {
    errorMessage.textContent = "Invalid Email";
  } else if (password.length < 6) {
    errorMessage.textContent = "Password must be at least 6 characters";
  } else {
    errorMessage.textContent = "";
  }
}

// Input Events
nameInput.addEventListener("input", validateInputs);
emailInput.addEventListener("input", validateInputs);
passwordInput.addEventListener("input", validateInputs);

// Task 6: Reset Form
form.addEventListener("reset", function () {
  errorMessage.textContent = "";
  submitted = false;
});
