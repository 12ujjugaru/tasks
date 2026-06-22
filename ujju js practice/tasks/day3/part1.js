// Task 1

function multiply(num1, num2) {
    return num1 * num2;
}

console.log(multiply(4, 5));


// Task 2

function getFullName(givenName, familyName) {
    return `${givenName} ${familyName}`;
}

console.log(getFullName("Ujju", "Garu"));


// Task 3

function isEven(number) {
    return number % 2 === 0;
}

console.log(isEven(8));
console.log(isEven(7));


// Task 4

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

console.log(capitalize("hello"));


// Task 5

function calculateArea(circleRadius) {
    return 3.14 * circleRadius * circleRadius;
}

console.log(calculateArea(5));


// Task 6

function getInitials(givenName, familyName) {
    return `${givenName[0].toUpperCase()}.${familyName[0].toUpperCase()}.`;
}

console.log(getInitials("Ujju", "Garu"));


// Task 7

function fahrenheitToCelsius(temperature) {
    return (temperature - 32) * 5 / 9;
}

console.log(fahrenheitToCelsius(98));


// Task 8

function reverseString(word) {
    return word.split("").reverse().join("");
}

console.log(reverseString("JavaScript"));


// Task 9

function findMax(values) {
    return Math.max(...values);
}

console.log(findMax([10, 50, 25, 100, 75]));


// Task 10

function formatDate(yearValue, monthValue, dayValue) {
    return `${dayValue}/${monthValue}/${yearValue}`;
}

console.log(formatDate(2026, 6, 21));