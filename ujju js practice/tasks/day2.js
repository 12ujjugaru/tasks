// Task 1 — “this” inside an object method

const account = {
    username: "Ujju",

    login() {
        console.log(`Logged in as ${this.username}`);
    }
};

account.login();


// Task 2 — “this” losing context

const saveButton = {
    label: "Save",

    click() {
        console.log(this.label);
    }
};

const detachedFunction = saveButton.click;

// detachedFunction(); // undefined

const boundFunction = saveButton.click.bind(saveButton);

boundFunction();


// Task 3 — Module: Export a config
// Simulated in one file

const API_BASE_URL = "https://api.example.com";

console.log(API_BASE_URL);


// Task 4 — Module: Utility functions

function formatCurrency(amount) {
    return `$${amount}`;
}

function generateRandomId() {
    return Math.floor(Math.random() * 10000);
}

function getTodayDate() {
    return new Date().toLocaleDateString();
}

console.log(formatCurrency(250));
console.log(generateRandomId());
console.log(getTodayDate());


// Task 5 — Class representing a Product

class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    getInfo() {
        return `${this.name} costs $${this.price}`;
    }
}

const laptop = new Product("Laptop", 800);

console.log(laptop.getInfo());


// Task 6 — Inheritance example

class FoodProduct extends Product {
    constructor(name, price, expiryDate) {
        super(name, price);
        this.expiryDate = expiryDate;
    }

    getFoodInfo() {
        return `${this.name} expires on ${this.expiryDate}`;
    }
}

const cheese = new FoodProduct("Cheese", 10, "2026-07-01");

console.log(cheese.getFoodInfo());


// Task 7 — Promise for fetching settings

function fetchSettings() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                theme: "dark",
                language: "English"
            });
        }, 2000);
    });
}

fetchSettings().then(settings => {
    console.log(settings);
});


// Task 8 — async/await fetching mock data

function fetchUsers() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(["Ram", "Hari", "Sita"]);
        }, 1000);
    });
}

async function showUsers() {
    const users = await fetchUsers();
    console.log(users);
}

showUsers();


// Task 9 — try/catch handling API errors

function fetchUsersWithError() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.5) {
                resolve(["Ram", "Hari", "Sita"]);
            } else {
                reject("Failed to fetch users");
            }
        }, 1000);
    });
}

async function showUsersSafely() {
    try {
        const users = await fetchUsersWithError();
        console.log(users);
    } catch (error) {
        console.log("Something went wrong. Please try again.");
    }
}

showUsersSafely();


// Task 10 — Combine everything

function fetchProducts() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.3) {
                resolve([
                    new Product("Phone", 500),
                    new Product("Tablet", 300)
                ]);
            } else {
                reject("Network Error");
            }
        }, 1000);
    });
}

async function displayProducts() {
    try {
        console.log("API URL:", API_BASE_URL);

        const products = await fetchProducts();

        products.forEach(product => {
            console.log(
                `${product.name} - ${formatCurrency(product.price)}`
            );
        });
    } catch (error) {
        console.log("Unable to load products.");
    }
}

displayProducts();