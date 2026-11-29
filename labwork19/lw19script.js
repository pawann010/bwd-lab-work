function calculate(operator) {
  // input ki values variables me store
  let a = Number(document.getElementById("num1").value);
  let b = Number(document.getElementById("num2").value);
  let answer;

  if (operator === "+") {
    answer = a + b;
  } else if (operator === "-") {
    answer = a - b;
  } else if (operator === "*") {
    answer = a * b;
  } else if (b === 0) {
    answer = "Cannot divide by zero";
  } else {
    answer = a / b;
  }

  document.getElementById("result").textContent = `Result: ${answer}`;
}