// Task 1 – Variables and Template Literals

let givenName = "Ujju";
let familyName = "Garu";

let greetingText = `Hello, ${givenName} ${familyName}!`;
console.log(greetingText);


// Task 2 – let and const Scope

{
    let score = 10;
    console.log("Inside block (let):", score);
}

// console.log("Outside block (let):", score); // Error: score is not defined

{
    const limit = 20;
    console.log("Inside block (const):", limit);
}

// console.log("Outside block (const):", limit); // Error: limit is not defined


// Task 3 – Arrow Function Simple

const welcomeUser = (personName) => {
    return `Hello, ${personName}!`;
};

console.log(welcomeUser("Ujju"));


// Task 4 – Arrow Function with Multiple Parameters

const calculateProduct = (num1, num2) => {
    return num1 * num2;
};

console.log(calculateProduct(5, 6));


// Task 5 – Object Destructuring

const userDetails = {
    fullName: "Ujju Garu",
    age: 18,
    nation: "Nepal"
};

const { fullName, nation } = userDetails;

console.log(fullName);
console.log(nation);


// Task 6 – Array Destructuring

const marks = [10, 20, 30, 40];

const [englishMarks, mathMarks] = marks;

console.log(englishMarks);
console.log(mathMarks);


// Task 7 – Default Parameters

function greetUser(userName = "Guest") {
    return `Hello, ${userName}!`;
}

console.log(greetUser("Ujju"));
console.log(greetUser());


// Task 8 – Rest Operator (Sum of Numbers)

function addNumbers(...values) {
    let total = 0;

    for (let value of values) {
        total += value;
    }

    return total;
}

console.log(addNumbers(1, 2, 3, 4));


// Task 9 – Spread Operator with Arrays

const firstList = [1, 2, 3];
const secondList = [4, 5];

const combinedList = [...firstList, ...secondList];

console.log(combinedList);


// Task 10 – Merge and Destructure Objects

const detailsOne = {
    x: 1,
    y: 2
};

const detailsTwo = {
    p: 3,
    q: 4
};

const combinedObject = {
    ...detailsOne,
    ...detailsTwo
};

const { x, q } = combinedObject;

console.log(x);
console.log(q);