/* ================================
   PART 1: VARIABLES & CONDITIONALS
================================ */
let userAge = 20; // Variable declaration
if (userAge >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}

/* ================================
   PART 2: CUSTOM FUNCTIONS
================================ */
// Function 1: Greeting user with DOM interaction
function greetUser() {
    let name = document.getElementById("username").value;
    let message = name ? `Hello, ${name}! Welcome.` : "Please enter your name.";
    document.getElementById("greeting").innerText = message;
}

// Function 2: Check if number is odd or even
function checkNumber() {
    let num = document.getElementById("numberInput").value;
    let result = "";
    if (num === "") {
        result = "Please enter a number.";
    } else if (num % 2 === 0) {
        result = `${num} is Even.`;
    } else {
        result = `${num} is Odd.`;
    }
    document.getElementById("numberResult").innerText = result;
}

/* ================================
   PART 3: LOOPS
================================ */
function showLoops() {
    let output = document.getElementById("loopOutput");
    output.innerHTML = ""; // Clear previous results

    // Example 1: For loop
    for (let i = 1; i <= 5; i++) {
        let li = document.createElement("li");
        li.textContent = "For Loop Count: " + i;
        output.appendChild(li);
    }

    // Example 2: While loop
    let j = 1;
    while (j <= 3) {
        let li = document.createElement("li");
        li.textContent = "While Loop Count: " + j;
        output.appendChild(li);
        j++;
    }
}

/* ================================
   PART 4: DOM INTERACTIONS
================================ */
// (1) Update innerText in greetUser()
// (2) Update innerText in checkNumber()
// (3) Create and append list items in showLoops()
