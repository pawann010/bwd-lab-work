function checkAge() {
  let input = document.getElementById("age").value;
  let age = Number(input);
  let message;

  if (input === "") {
    message = "Please enter your age.";
  } else if (age <= 0) {
    message = "Please enter a valid age.";
  } else if (age >= 100) {
    message = "Please check the age you entered.";
  } else if (age >= 17) {
    message = "You are eligible for university admission. Welcome!";
  } else {
    message = "Sorry, you must be at least 17 years old for admission.";
  }

  document.getElementById("result").textContent = message;
}