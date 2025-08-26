/* ================================
   Part 1: JavaScript Basics
   ================================ */

// Variable declarations
let visitorName = prompt("Welcome to PLP Academy’s Cultural Day! What’s your name?");
let visitorAge = prompt("How old are you?");

// Convert age to number
visitorAge = Number(visitorAge);

// Conditional logic
if (visitorAge >= 18) {
  console.log(`${visitorName}, you are old enough to attend without supervision.`);
} else {
  console.log(`${visitorName}, you may need a guardian to attend.`);
}

// Display greeting on page
const headerTitle = document.querySelector("header h2");
headerTitle.textContent = `Annual Cultural Day - Welcome, ${visitorName}! 👋`;


/* ================================
   Part 2: Functions
   ================================ */

// Function 1: Calculate total tickets cost with tax
function calculateTotalTickets(pricePerTicket, quantity, taxRate = 0.05) {
  let subtotal = pricePerTicket * quantity;
  let total = subtotal + subtotal * taxRate;
  return total.toFixed(2);
}

// Function 2: Toggle highlight class on table rows
function toggleHighlight(row) {
  row.classList.toggle("highlighted");
}


/* ================================
   Part 3: Loops
   ================================ */

// Loop 1: Countdown to event
console.log("Countdown to event:");
for (let i = 5; i >= 1; i--) {
  console.log(i);
}
console.log("🎉 Event Day is here!");

// Loop 2: List out activities dynamically in console
const activities = [
  "Opening Ceremony",
  "Traditional Dance",
  "Drama Skits",
  "Poetry Recital",
  "Guest Speech",
  "Closing Remarks"
];
activities.forEach((activity, index) => {
  console.log(`Activity ${index + 1}: ${activity}`);
});


/* ================================
   Part 4: DOM Manipulation
   ================================ */

// DOM 1: Form submission feedback
document.getElementById("registrationForm").addEventListener("submit", function (event) {
  event.preventDefault(); // prevent page reload

  let name = document.getElementById("fullname").value;
  let role = document.getElementById("role").value;

  alert(`Thank you for registering, ${name}! We’re excited to see you as a ${role}. 🎉`);

  this.reset();
});

// DOM 2: Add a dynamic note under the schedule
let note = document.createElement("p");
note.textContent = "✨ Note: Times are subject to change. Please check back for updates.";
note.style.fontStyle = "italic";
document.querySelector("section:nth-child(2)").appendChild(note);

// DOM 3: Add interactivity to table rows
const rows = document.querySelectorAll("tbody tr");
rows.forEach(row => {
  row.addEventListener("click", function () {
    toggleHighlight(row);
  });
});
