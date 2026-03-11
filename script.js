const billInput = document.getElementById("input");
const tips = document.getElementById("tips");
const total = document.getElementById("total");
const reset = document.getElementById("reset");

const sanitizeBillInput = (input) => {
  input = input.replace(/[^\d.]/g, "");

  if ((input.match(/\./g) || []).length > 1) {
    input = input.slice(0, -1);
  }

  return input;
};
billInput.addEventListener("input", () => {
  billInput.value = sanitizeBillInput(billInput.value);
});

reset.addEventListener("click", () => {
  total.innerText = "0.00";
  billInput.value = "0.00";
});

tips.addEventListener("click", (event) => {
  let sum = 0;
  if (event.target.tagName != "BUTTON") return;

  sum =
    (parseFloat(billInput.value) *
      parseFloat(event.target.textContent.replace("%", ""))) /
    100;
  total.innerText = parseFloat(billInput.value) + sum;
});
