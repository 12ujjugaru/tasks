// Task 1 – Create an array colors with 5 color names and log the third element.

const colorList = ["Purple", "Orange", "Green", "White", "Gray"];

console.log(colorList[2]);


// Task 2 – Create an object book with properties title, author, pages, and publishedYear.

const novel = {
    title: "Atomic Habits",
    author: "James Clear",
    pages: 320,
    publishedYear: 2018
};

console.log(novel);


// Task 3 – Add a new property isRead: true to an existing book object immutably (return new object).

const modifiedBook = {
    ...novel,
    isRead: true
};

console.log(modifiedBook);


// Task 4 – Create an array of 3 objects, each representing a student with name and grade.

const studentList = [
    {
        name: "Sita",
        grade: "A"
    },
    {
        name: "Gita",
        grade: "B+"
    },
    {
        name: "Ujju",
        grade: "A+"
    }
];

console.log(studentList);


// Task 5 – Create a nested object company with properties name, location,
// and employees (an array of names).

const office = {
    name: "Digital Hub",
    location: "Pokhara",
    employees: ["Sita", "Gita", "Ujju"]
};

console.log(office);


// Task 6 – From an array numbers = [10, 20, 30],
// create a new array with each value increased by 5 immutably.

const marks = [10, 20, 30];

const updatedMarks = marks.map(value => value + 5);

console.log(updatedMarks);


// Task 7 – Create an object car and add a new property color immutably.

const vehicle = {
    brand: "Honda",
    model: "Civic"
};

const modifiedVehicle = {
    ...vehicle,
    color: "Black"
};

console.log(modifiedVehicle);


// Task 8 – Create an array shoppingList and add a new item at the beginning immutably.

const groceryItems = ["Milk", "Bread", "Eggs"];

const newGroceryItems = ["Rice", ...groceryItems];

console.log(newGroceryItems);


// Task 9 – Create an object profile with nested address object containing city and country.

const userProfile = {
    name: "Ujju Garu",
    address: {
        city: "Butwal",
        country: "Nepal"
    }
};

console.log(userProfile);


// Task 10 – From an array of objects products,
// create a new array with only name and price properties.

const itemList = [
    {
        name: "Headphones",
        price: 120,
        stock: 8
    },
    {
        name: "Keyboard",
        price: 75,
        stock: 12
    },
    {
        name: "Mouse",
        price: 40,
        stock: 20
    }
];

const productSummary = itemList.map(item => ({
    name: item.name,
    price: item.price
}));

console.log(productSummary);