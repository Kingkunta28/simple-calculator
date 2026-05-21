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
