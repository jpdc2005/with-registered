document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const form = e.target;
  let hasError = false;

  const errorMessages = form.querySelectorAll(".error-message");
  errorMessages.forEach((el) => (el.textContent = ""));

  const firstName = form.firstName.value.trim();
  const lastName = form.lastName.value.trim();
  const batch = form.batch.value.trim();
  const technology = form.technology.value;
  const idNumber = form.idNumber.value.trim();
  const contactNumber = form.contactNumber.value.trim();
  
  if (firstName === "") {
    showError("firstName", "First name is required.");
    hasError = true;
  }

  if (lastName === "") {
    showError("lastName", "Last name is required.");
    hasError = true;

  }

  if (batch === "") {
    showError("batch", "Batch is required.");
    hasError = true;
  }

  if (!technology) {
    showError("technology", "Please select a technology.");
    hasError = true;
  }

  const idPattern = /^20\d{2}-\d{2}-\d{3}$/;
  if (!idPattern.test(idNumber)) {
    showError("idNumber", "ID Number must be in the format 20XX-XX-XXX.");
    hasError = true;
  }

  const contactPattern = /^09\d{9}$/;
  if (!contactPattern.test(contactNumber)) {
    showError("contactNumber", "Contact number must be 11 digits and start with 09.");
    hasError = true;

  }

  if (!hasError) {
    alert("Form submitted successfully!");
    form.reset();
  }
});

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const errorSpan = field.parentElement.querySelector(".error-message");
  if (errorSpan) {
    errorSpan.textContent = message;
    errorSpan.style.color = "red";
    errorSpan.style.fontSize = "13px";
  }

}
