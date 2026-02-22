//Addition klassisch
function sumsy(a, b) {
    return a + b;
};
console.log(sumsy(3, 5));

//Addition Arrow-Funktion
const sum = (a, b) => a + b;
console.log(sum(7, 77));

//Subtraktion
const subtract = (a, b) => a - b;
console.log(subtract(77, 7));

//Multiplikation
const multiply = (a, b) => a * b;
console.log(multiply(77, 7));

//Division
const divide = (a, b) => a / b;
console.log(divide(77, 7));

module.exports = { sum, subtract, multiply, divide };