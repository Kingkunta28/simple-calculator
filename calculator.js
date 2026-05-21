const display = document.querySelector(".calculator input");
const buttons = document.querySelectorAll(".calculator button");
const operators = ["+", "-", "*", "/", "%"];
let justEvaluated = false;

display.value = "";

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent.trim();

    if (value === "AC") {
      display.value = "";
      justEvaluated = false;
      return;
    }

    if (value === "DEL") {
      display.value = display.value.slice(0, -1);
      justEvaluated = false;
      return;
    }

    if (value === "=") {
      if (!display.value) return;

      try {
        const result = Function(`"use strict"; return (${display.value})`)();
        display.value = Number.isFinite(result) ? result : "Error";
      } catch {
        display.value = "Error";
      }
      justEvaluated = true;
      return;
    }

    if (value === "%") {
      if (!display.value || display.value === "Error") return;

      const match = display.value.match(/(\d+(\.\d+)?)$/);
      if (!match) return;

      const lastNumber = match[1];
      const percentValue = String(Number(lastNumber) / 100);
      display.value = display.value.slice(0, -lastNumber.length) + percentValue;
      justEvaluated = false;
      return;
    }

    if (display.value === "Error") {
      display.value = "";
    }

    if (justEvaluated && !operators.includes(value)) {
      display.value = "";
    }

    justEvaluated = false;
    display.value += value;
  });
});
