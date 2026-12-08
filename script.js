
const display = document.getElementById("display");

const buttons = document.querySelectorAll(".buttons button");

let firstNumber = "";
let operator = "";
let secondNumber = "";

// Calculate result
function calculate() {

    const num1 = Number(firstNumber);
    const num2 = Number(secondNumber);

    let result;

    switch (operator) {

        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":

            if (num2 === 0) {
                display.value = "Cannot divide by 0";
                firstNumber = "";
                secondNumber = "";
                operator = "";
                return;
            }

            result = num1 / num2;
            break;

        case "%":
            result = num1 % num2;
            break;

        default:
            return;
    }

    // Avoid unnecessary decimal precision
    if (!Number.isFinite(result)) {
        display.value = "Error";
        return;
    }

    result = Number(result.toPrecision(12));

    display.value = String(result);

    firstNumber = String(result);
    secondNumber = "";
    operator = "";
}

// Handle button clicks
buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        // Number buttons
        if (/^\d$/.test(value)) {

            if (operator === "") {

                firstNumber += value;
                display.value = firstNumber;

            } else {

                secondNumber += value;
                display.value = secondNumber;

            }

        }

        // Operator buttons
        else if (["+", "-", "*", "/", "%"].includes(value)) {

            if (firstNumber !== "") {

                operator = value;

            }

        }

        // Equal button
        else if (value === "=") {

            if (
                firstNumber !== "" &&
                operator !== "" &&
                secondNumber !== ""
            ) {

                calculate();

            }

        }

        // Clear button
        else if (value === "AC") {

            firstNumber = "";
            secondNumber = "";
            operator = "";

            display.value = "0";

        }

        // Delete last digit
        else if (value === "DEL") {

            if (operator === "") {

                firstNumber = firstNumber.slice(0, -1);

                display.value = firstNumber || "0";

            } else {

                secondNumber = secondNumber.slice(0, -1);

                display.value = secondNumber || "0";

            }

        }

        // Decimal button
        else if (value === ".") {

            if (operator === "") {

                if (!firstNumber.includes(".")) {

                    firstNumber = firstNumber || "0";

                    firstNumber += ".";

                    display.value = firstNumber;

                }

            } else {

                if (!secondNumber.includes(".")) {

                    secondNumber = secondNumber || "0";

                    secondNumber += ".";

                    display.value = secondNumber;

                }

            }

        }

    });

});