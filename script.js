const age = document.getElementById("age");
const height = document.getElementById("height");
const weight = document.getElementById("weight");
const male = document.getElementById("male");
const female = document.getElementById("female");
const resultDisplay = document.getElementById("result");
const comment = document.querySelector(".comment");

const modal = document.getElementById("Mymodal");
const modalText = document.getElementById("modalText");
const span = document.querySelector(".close");

function showModal(message) {
  modal.style.display = "block";
  modalText.textContent = message;
}

span.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };

function calculate() {
  if (
    !age.value ||
    !height.value ||
    !weight.value ||
    (!male.checked && !female.checked)
  ) {
    showModal("All fields are required!");
    return;
  }
  countBmi();
}

function countBmi() {
  const h = parseFloat(height.value) / 100;
  const w = parseFloat(weight.value);
  const bmi = w / (h * h);

  let resultText;
  if (bmi < 18.5) resultText = "Underweight";
  else if (bmi <= 24.9) resultText = "Healthy";
  else if (bmi <= 29.9) resultText = "Overweight";
  else if (bmi <= 34.9) resultText = "Obese";
  else resultText = "Extremely Obese";

  resultDisplay.textContent = bmi.toFixed(2);
  comment.textContent =`You are ${resultText}`;
  comment.style.display = "inline-block";
}