function changeText() {
  document.getElementById("message").textContent = "Text changed successfully!";
}

function changeColor(color) {
  document.getElementById("title").style.color = color;
}

function showDate() {
  document.getElementById("date").textContent = new Date().toLocaleString();
}

function showSum() {
  let a = Number(document.getElementById("num1").value);
  let b = Number(document.getElementById("num2").value);
  document.getElementById("sum").textContent = "Sum: " + (a + b);
}

function changeBox() {
  document.getElementById("box").style.backgroundColor = "green";
}