// ACTIONS

function addInput(value) {
   let text = document.getElementById("output").textContent;
   // console.log(`This is current text: ${text}`);
   text += value;
   document.getElementById("output").textContent = text;
   // console.log(`This is updated text: ${text}`);
}

function parseEquation() {
    let equation = document.getElementById("output").textContent;
    const operators = ["+", "-", "*", "/"];
    for (let index = 0; index < operators.length; index++) {
        if (equation.includes(operators[index])) {
            let numbers = equation.split(operators[index]);
            // console.log(`These are the numbers: ${numbers[0]} and ${numbers[1]}`);
            let operator = operators[index];
            // console.log(`This is the operator: ${operator}`);
            return [numbers, operator];
        }
    }
    return [parseInt(equation)];
}

function solveEquation() {
    let components = parseEquation();

    let num1 = Number(components[0][0]);
    let num2 = Number(components[0][1]);
    let op = components[1];
    let result;

    if (op == "+") {
        result = num1 + num2;
    } else if (op == "-") {
        result = num1 - num2;
    } else if (op == "*") {
        result = num1 * num2;
    } else if (op == "/") {
        if (num2 == 0) {
            window.alert("can't divide by 0");
            result = ":P"
        } else {
            result = num1 / num2;
        }
    }

    // console.log(`The result is: ${result}`);
    document.getElementById("output").textContent = result;
}

function clearOutput() {
    document.getElementById("output").textContent = "";
}