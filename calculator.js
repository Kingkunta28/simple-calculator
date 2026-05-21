const display = document.querySelector(".calculator input");
const buttons = document.querySelectorAll(".calculator button");
const operators = ["+", "-", "*", "/", "%"];
let justEvaluated = false;

display.value = "";

function applyPercentage(expression) {
  const exp = expression.trim();
  const pattern = /^(-?\d*\.?\d+)([+\-*/])(-?\d*\.?\d+)$/;
  const parts = exp.match(pattern);

  if (parts) {
    const left = Number(parts[1]);
    const operator = parts[2];
    const right = Number(parts[3]);

    if (!Number.isFinite(left) || !Number.isFinite(right)) return exp;

    if (operator === "+" || operator === "-") {
      return `${left}${operator}${(left * right) / 100}`;
    }

    return `${left}${operator}${right / 100}`;
  }

  const lastNumberMatch = exp.match(/(-?\d*\.?\d+)$/);
  if (!lastNumberMatch) return exp;

  const lastNumber = lastNumberMatch[1];
  const percentValue = String(Number(lastNumber) / 100);
  return exp.slice(0, -lastNumber.length) + percentValue;
}

function normalizePercentageForEval(expression) {
  const exp = expression.replace(/\s+/g, "");
  const binaryPercentPattern = /^(-?\d*\.?\d+)([+\-*/])(-?\d*\.?\d+)%$/;
  const binaryMatch = exp.match(binaryPercentPattern);

  if (binaryMatch) {
    const left = Number(binaryMatch[1]);
    const operator = binaryMatch[2];
    const right = Number(binaryMatch[3]);

    if (operator === "+" || operator === "-") {
      return `${left}${operator}${(left * right) / 100}`;
    }

    return `${left}${operator}${right / 100}`;
  }

  return exp.replace(/(-?\d*\.?\d+)%/g, "($1/100)");
}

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
        const expression = normalizePercentageForEval(display.value);
        const result = Function(`"use strict"; return (${expression})`)();
        display.value = Number.isFinite(result) ? result : "Error";
      } catch {
        display.value = "Error";
      }
      justEvaluated = true;
      return;
    }

    if (value === "%") {
      if (!display.value || display.value === "Error") return;

      display.value = applyPercentage(display.value);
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
