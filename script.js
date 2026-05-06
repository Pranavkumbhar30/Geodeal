let currentUser = null;
// Register User
const registerForm = document.getElementById("registerForm");
registerForm.addEventListener("submit", function(e) {
e.preventDefault();
const email = document.getElementById("regEmail").value;
const password = document.getElementById("regPassword").value;
if (password.length !== 6) {
alert("Password must be exactly 6 digits.");
return;
}
const userData = {
password: password,
lands: []
};
localStorage.setItem(email, JSON.stringify(userData));
alert("Registration Successful!");
registerForm.reset();
});
// Login User
const loginForm = document.getElementById("loginForm");
loginForm.addEventListener("submit", function(e) {
e.preventDefault();
const email = document.getElementById("loginEmail").value;
const password = document.getElementById("loginPassword").value;
const storedUser = JSON.parse(localStorage.getItem(email));
if (storedUser && storedUser.password === password) {
currentUser = email;
alert("Login Successful!");
document.getElementById("authSection").classList.add("hidden");
document.getElementById("dashboard").classList.remove("hidden");
} else {
alert("Invalid Credentials!");
}
});
// Show Sell Form
function showSellForm() {
document.getElementById("sellSection").classList.remove("hidden");
document.getElementById("buySection").classList.add("hidden");
}
// Show Buy Section
function showBuySection() {
document.getElementById("buySection").classList.remove("hidden");
document.getElementById("sellSection").classList.add("hidden");
displayAvailableLands();
}
// Sell Land Form Submission
const sellForm = document.getElementById("sellForm");
sellForm.addEventListener("submit", function(e) {
e.preventDefault();
const landData = {
sellerName: document.getElementById("sellerName").value,
sellerContact: document.getElementById("sellerContact").value,
location: document.getElementById("landLocation").value,
area: document.getElementById("landArea").value,
price: document.getElementById("landPrice").value,
description: document.getElementById("landDescription").value,
sellerEmail: currentUser
};
let allLands = JSON.parse(localStorage.getItem("allLands")) || [];
allLands.push(landData);
localStorage.setItem("allLands", JSON.stringify(allLands));
alert("Land listed successfully!");
sellForm.reset();
});
// Display Lands for Buyers
function displayAvailableLands() {
const buyerListings = document.getElementById("buyerListings");
buyerListings.innerHTML = "";
let allLands = JSON.parse(localStorage.getItem("allLands")) || [];
allLands.forEach((land, index) => {
const card = document.createElement("div");
card.classList.add("land-card");
card.innerHTML = `
 <h3>${land.location}</h3>
 <p><strong>Area:</strong> ${land.area}</p>
 <p><strong>Price:</strong> ${land.price}</p>
 <p><strong>Description:</strong> ${land.description}</p>
 <button onclick="secureBuy(${index})">Request Purchase</button>
 `;
buyerListings.appendChild(card);
});
}
// Secure Buy Mechanism
function secureBuy(index) {
const buyerName = prompt("Enter Buyer Full Name:");
const buyerContact = prompt("Enter Buyer Contact Number:");
if (!buyerName || !buyerContact) {
alert("Buyer details are required.");
return;
}
let allLands = JSON.parse(localStorage.getItem("allLands")) || [];
const selectedLand = allLands[index];
const transaction = {
buyerName,
buyerContact,
buyerEmail: currentUser,
sellerName: selectedLand.sellerName,
sellerContact: selectedLand.sellerContact,
landLocation: selectedLand.location,
landPrice: selectedLand.price
};
let transactions = JSON.parse(localStorage.getItem("transactions")) ||
[];
transactions.push(transaction);
localStorage.setItem("transactions", JSON.stringify(transactions));
alert("Purchase request secured successfully! Seller will be contacted securely.");
}