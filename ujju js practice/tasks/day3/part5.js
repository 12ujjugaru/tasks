// Task 1 – Write a higher-order function repeat(action, times)
// that calls action function times times.

function repeat(task, count) {
    for (let i = 0; i < count; i++) {
        task();
    }
}

repeat(() => console.log("Welcome"), 3);


// Task 2 – Create a function operate(arr, fn)
// that applies fn to each element using map.

function operate(values, operation) {
    return values.map(operation);
}

console.log(operate([1, 2, 3], value => value * 2));


// Task 3 – Write a function filterBy(arr, conditionFn)
// that returns filtered array using the provided condition.

function filterBy(values, checkCondition) {
    return values.filter(checkCondition);
}

console.log(filterBy([1, 2, 3, 4, 5], value => value % 2 === 0));


// Task 4 – Create a higher-order function logger(fn)
// that logs "before" and "after" calling fn.

function logger(callback) {
    return function () {
        console.log("before");
        callback();
        console.log("after");
    };
}

const greetUser = logger(() => console.log("Hello"));

greetUser();


// Task 5 – Write a function createAdder(x)
// that returns a new function adding x to its argument.

function createAdder(baseNumber) {
    return function (nextNumber) {
        return baseNumber + nextNumber;
    };
}

const addTen = createAdder(10);

console.log(addTen(5));


// Task 6 – Create a higher-order function sortBy(arr, key)
// that sorts array of objects by given key.

function sortBy(data, property) {
    return [...data].sort((first, second) => first[property] - second[property]);
}

const people = [
    { name: "Ujju", age: 20 },
    { name: "Hari", age: 18 },
    { name: "Sita", age: 22 }
];

console.log(sortBy(people, "age"));


// Task 7 – Write a function pipeline(...functions)
// that chains multiple functions (apply one after another).

function pipeline(...operations) {
    return function (input) {
        return operations.reduce((currentValue, operation) => operation(currentValue), input);
    };
}

const finalResult = pipeline(
    value => value + 3,
    value => value * 2
);

console.log(finalResult(5));


// Task 8 – Create a higher-order function withTax(taxRate)
// that returns a function to add tax to price.

function withTax(rate) {
    return function (amount) {
        return amount + amount * rate;
    };
}

const addTax = withTax(0.13);

console.log(addTax(100));


// Task 9 – Write a function debounce(fn, delay)
// that delays function execution (basic version).

function debounce(callback, time) {
    return function () {
        setTimeout(callback, time);
    };
}

const showMessage = debounce(
    () => console.log("Executed after delay"),
    2000
);

showMessage();


// Task 10 – Create a higher-order function memoize(fn)
// that caches results of expensive pure functions.

function memoize(callback) {
    const cacheStorage = {};

    return function (input) {
        if (cacheStorage[input] !== undefined) {
            return cacheStorage[input];
        }

        cacheStorage[input] = callback(input);

        return cacheStorage[input];
    };
}

const squareNumber = memoize(number => number * number);

console.log(squareNumber(5));
console.log(squareNumber(5));