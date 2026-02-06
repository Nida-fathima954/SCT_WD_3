const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

// Button click handling
buttons.forEach(button => {
  button.addEventListener("click", () => handleInput(button.textContent));
});

// Keyboard input handling
document.addEventListener("keydown", (e) => {
  if (
    (e.key >= "0" && e.key <= "9") ||
    "+-*/.".includes(e.key)
  ) {
    handleInput(e.key);
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});

// Main input handler
function handleInput(value) {
  if (value === "C") {
    clearDisplay();
  } else if (value === "=") {
    calculate();
  } else {
    currentInput += value;
    display.value = currentInput;
  }
}

// Calculate expression
function calculate() {
  try {
    if (currentInput === "") return;

    let result = eval(currentInput);

    if (!isFinite(result)) {
      throw new Error("Math Error");
    }

    display.value = result;
    currentInput = result.toString();
  } catch (error) {
    display.value = "Error";
    currentInput = "";
  }
}

// Clear display
function clearDisplay() {
  currentInput = "";
  display.value = "";
}
