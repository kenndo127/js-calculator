const screen = document.querySelector("#screen");
const buttons = document.querySelector(".buttons");

let num1 = "";
let operation = "";
let num2 = "";
let tempResult = "";

buttons.addEventListener('click', (e) => {
    const key = e.target.textContent;

    if(key >= "0" && key <= "9"){

        if(operation === ""){
            num1 += key;
            screen.value = num1;
        } else {
            num2 += key;
            screen.value = num2;
        }

    } else if (key === "+" || key === "*" || key === "-" || key === "/"){

        //Maps to chaining answers without equal sign
        if(num2 !== ""){
            const result = operate(operation, Number(num1), Number(num2));
            screen.value = result;
            num1 = result;
            num2 = "";
        }

        //Maps to the equal sign
        if(num1 === ""){
            num1 = tempResult;
        }

        operation = key;

    } else if (key === "="){
        if(num2 === "" || num1 ===""){}
        else {
            const result = operate(operation, Number(num1), Number(num2));
            tempResult = result;
            num1 = num2 = operation  = "";
            screen.value = result; 
        }
    } else if(key === "AC"){
        num1 = num2 = operation  = tempResult = "";
        screen.value = 0;
    }
});

function add(num1, num2){
    return num1 + num2;
}

function subtract(num1, num2){
    return num1 - num2;
}

function divide(num1, num2){
    if(num2 == 0){
        return "Error! Cannot divide by 0";
    } else {
        return num1 / num2;
    }
}

function multiply(num1, num2){
    return num1 * num2;
}

function operate(operator, num1, num2){
    switch(operator){

        case "+" : return add(num1, num2);

        case "-" : return subtract(num1, num2);

        case "/" : return divide(num1, num2);

        case "*" : return multiply(num1, num2);

        default: return "Invalid Operator!";
    }
}