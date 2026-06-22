// Task 1 – Use map to double all numbers in [1, 2, 3, 4, 5].

const valuesA = [1, 2, 3, 4, 5];

const doubleValues = valuesA.map(value => value * 2);

console.log(doubleValues);


// Task 2 – Use filter to get all even numbers from [1, 2, 3, 4, 5, 6].

const valuesB = [1, 2, 3, 4, 5, 6];

const evenValues = valuesB.filter(value => value % 2 === 0);

console.log(evenValues);


// Task 3 – Use reduce to calculate the sum of [10, 20, 30, 40].

const valuesC = [10, 20, 30, 40];

const total = valuesC.reduce((currentSum, value) => currentSum + value, 0);

console.log(total);


// Task 4 – Use find to get the first object with age > 18 from an array of user objects.

const membersA = [
    { name: "Sita", age: 16 },
    { name: "Ujju", age: 20 },
    { name: "Gita", age: 25 }
];

const firstAdult = membersA.find(member => member.age > 18);

console.log(firstAdult);


// Task 5 – Use forEach to log each element of ["apple", "banana", "orange"] with its index.

const fruitNames = ["apple", "banana", "orange"];

fruitNames.forEach((fruitName, position) => {
    console.log(position, fruitName);
});


// Task 6 – Use map to extract only names from an array of user objects.

const membersB = [
    { name: "Ujju", age: 18 },
    { name: "Sita", age: 22 },
    { name: "Gita", age: 25 }
];

const memberNames = membersB.map(member => member.name);

console.log(memberNames);


// Task 7 – Use filter to get products with price < 100 from an array of product objects.

const itemList = [
    { name: "Pencil", price: 15 },
    { name: "Calculator", price: 150 },
    { name: "Notebook", price: 90 }
];

const affordableItems = itemList.filter(item => item.price < 100);

console.log(affordableItems);


// Task 8 – Use reduce to find the maximum value in an array of numbers.

const valuesD = [10, 50, 30, 90, 40];

const highestValue = valuesD.reduce((largest, value) => {
    return value > largest ? value : largest;
});

console.log(highestValue);


// Task 9 – Use map and filter together to get names of adults (age >= 18) in uppercase.

const membersC = [
    { name: "Ram", age: 15 },
    { name: "Ujju", age: 20 },
    { name: "Hari", age: 25 }
];

const capitalizedNames = membersC
    .filter(member => member.age >= 18)
    .map(member => member.name.toUpperCase());

console.log(capitalizedNames);


// Task 10 – Use forEach to build an HTML unordered list string from an array of items.

const devices = ["Laptop", "Smartphone", "Tablet"];

let listHTML = "<ul>";

devices.forEach(device => {
    listHTML += `<li>${device}</li>`;
});

listHTML += "</ul>";

console.log(listHTML);