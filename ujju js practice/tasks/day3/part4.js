// Task 1 – Update an object's age from 25 to 26 immutably using spread operator.

const userInfo = {
    name: "Ujju Garu",
    age: 25
};

const modifiedUserInfo = {
    ...userInfo,
    age: 26
};

console.log(modifiedUserInfo);


// Task 2 – Add a new hobby to a person's hobbies array immutably.

const favoriteHobbies = ["Singing", "Gaming"];

const newHobbiesList = [...favoriteHobbies, "Drawing"];

console.log(newHobbiesList);


// Task 3 – Remove the last element from an array immutably.

const scoresA = [10, 20, 30, 40];

const shortenedScores = scoresA.slice(0, -1);

console.log(shortenedScores);


// Task 4 – Replace the second element in an array immutably.

const scoresB = [10, 20, 30, 40];

const modifiedScores = [
    scoresB[0],
    50,
    ...scoresB.slice(2)
];

console.log(modifiedScores);


// Task 5 – Change a nested property address.city in an object immutably.

const userProfile = {
    name: "Ujju Garu",
    address: {
        city: "Butwal",
        country: "Nepal"
    }
};

const newUserProfile = {
    ...userProfile,
    address: {
        ...userProfile.address,
        city: "Pokhara"
    }
};

console.log(newUserProfile);


// Task 6 – Add a new key-value pair to an object immutably.

const vehicleInfo = {
    brand: "Honda",
    model: "Civic"
};

const newVehicleInfo = {
    ...vehicleInfo,
    color: "Black"
};

console.log(newVehicleInfo);


// Task 7 – Remove a property deletedAt from an object immutably.

const documentInfo = {
    name: "notes.pdf",
    size: "3MB",
    deletedAt: "2026-06-21"
};

const { deletedAt, ...activeDocument } = documentInfo;

console.log(activeDocument);


// Task 8 – Merge two arrays immutably into a new array.

const firstNumbers = [1, 2, 3];

const secondNumbers = [4, 5, 6];

const combinedNumbers = [...firstNumbers, ...secondNumbers];

console.log(combinedNumbers);


// Task 9 – Merge two objects immutably into a new object.

const detailsA = {
    x: 1,
    y: 2
};

const detailsB = {
    z: 3,
    w: 4
};

const combinedDetails = {
    ...detailsA,
    ...detailsB
};

console.log(combinedDetails);


// Task 10 – Update a specific object in an array of objects immutably (by id).

const studentData = [
    {
        id: 1,
        name: "Ram"
    },
    {
        id: 2,
        name: "Ujju"
    },
    {
        id: 3,
        name: "Hari"
    }
];

const updatedStudentData = studentData.map(student =>
    student.id === 2
        ? { ...student, name: "Sita" }
        : student
);

console.log(updatedStudentData);