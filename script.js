function newCalc(screenDiv) {
  const calc = {
    screen: "0",
    getScreen: function () {
      return calc.screen;
    },

    renderScreen: function () {
      screenDiv.textContent = calc.screen;
    },

    addNumber: function (number) {
      if (calc.screen === "0") {
        calc.screen = number;
      } else {
        calc.screen += number;
      }

      calc.renderScreen();
    },

    addDecimal: function () {
      let currentNum = calc.screen;
      const operator = calc.hasOperator();

      if (operator) {
        const parts = calc.screen.split(operator);
        currentNum = parts[1];
      }

      if (!currentNum.includes(".")) {
        calc.screen += ".";
        calc.renderScreen();
      }
    },

    hasOperator: function () {
      const rest = calc.screen.slice(1);

      if (rest.includes("+")) {
        return "+";
      }
      if (rest.includes("-")) {
        return "-";
      }
      if (rest.includes("*")) {
        return "*";
      }
      if (rest.includes("/")) {
        return "/";
      }
      return false;
    },

    addPlus: function () {
      if (!calc.hasOperator()) {
        calc.screen += "+";
        calc.renderScreen();
      }
    },

    addMinus: function () {
      if (!calc.hasOperator()) {
        calc.screen += "-";
        calc.renderScreen();
      }
    },

    addMultiplicator: function () {
      if (!calc.hasOperator()) {
        calc.screen += "*";
        calc.renderScreen();
      }
    },

    addDivider: function () {
      if (!calc.hasOperator()) {
        calc.screen += "/";
        calc.renderScreen();
      }
    },

    calculate: function (operator) {
      const parts = calc.screen.split(operator);
      const firstNum = Number(parts[0]);
      const secondNum = Number(parts[1]);

      if (secondNum === "") {
        return;
      }

      let total;

      if (operator === "+") {
        total = firstNum + secondNum;
      } else if (operator === "-") {
        total = firstNum - secondNum;
      } else if (operator === "*") {
        total = firstNum * secondNum;
      } else if (operator === "/") {
        total = firstNum / secondNum;
      }
      calc.screen = String(Number(total.toFixed(4)));
      calc.renderScreen();
    },

    addEquals: function () {
      console.log("Equal pressed!");
      const operator = calc.hasOperator();
      if (operator) {
        calc.calculate(operator);
      }
    },

    clear: function () {
      calc.screen = "0";
      calc.renderScreen();
    },
  };

  // initializing
  calc.renderScreen();

  return calc;
}

const calcScreen = document.querySelector(".screen");
const uiCalc = newCalc(calcScreen);

// next steps:
// add 2 operation option
