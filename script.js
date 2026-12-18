const display = document.getElementById("display");
let isResultDisplayed = false;

function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }

    const operators = ["+", "-", "*", "/"];
    const lastChar = display.value.slice(-1);
    if (isResultDisplayed && !operators.includes(value)) {
        display.value = "";
    }
    isResultDisplayed = false;
    if (operators.includes(value)) {
        if (display.value === "" && value !== "-") return;
        if (operators.includes(lastChar)) {
            display.value = display.value.slice(0, -1) + value;
            return;
        }
    }
    if (value === ".") {
        const parts = display.value.split(/[\+\-\*\/]/);
        const currentNumber = parts[parts.length - 1];
        if (currentNumber.includes(".")) return;
        if (currentNumber === "") {
            display.value += "0.";
            return;
        }
    }

    display.value += value;
}

function createBubbles(count = 15) {
    for (let i = 0; i < count; i++) {
        const bubble = document.createElement("div");
        bubble.classList.add("bubble");

        const size = Math.random() * 24 + 12; // 12px - 36px
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 100}vw`;
        bubble.style.animationDuration = `${Math.random() * 4 + 3}s`; // 3s - 7s
        bubble.style.animationDelay = `${Math.random() * 3}s`;

        document.body.appendChild(bubble);
    }
}

createBubbles(15);

function clearDisplay() {
    display.value = "";
    isResultDisplayed = false;
}

function deleteLast() {
    if (display.value === "Error") {
        clearDisplay();
        return;
    }
    display.value = display.value.slice(0, -1);
}

function calculate() {
    if (display.value === "" || display.value === "Error") return;

    try {
        const result = new Function("return " + display.value)();
        if (!isFinite(result) || isNaN(result)) {
            display.value = "Error";
        } else {
            display.value = Number(result.toFixed(10));
        }
        isResultDisplayed = true;
    } catch {
        display.value = "Error";
        isResultDisplayed = true;
    }
    for (let i = 0; i < 50; i++) {
      const bubble = document.createElement("div");
      bubble.classList.add("bubble");
      bubble.style.left = Math.random() * 100 + "vw";
      bubble.style.animationDuration = Math.random() * 10 + 5 + "s";
      bubble.style.width = bubble.style.height =
        Math.random() * 20 + 10 + "px";
      document.body.appendChild(bubble);
    }
}
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if ((key >= "0" && key <= "9") || key === "." || ["+", "-", "*", "/"].includes(key)) {
        appendValue(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteLast();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        clearDisplay();
    }
});
