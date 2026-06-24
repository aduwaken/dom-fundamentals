// Different ways to select elements
let title = document.querySelector("#main-title");
let description = document.querySelector("#description");
let changeBtn = document.querySelector("#change-btn");
let colorBtn = document.querySelector("#color-btn");
let cards = document.querySelectorAll(".card");

// Change title on page load
title.textContent = "DOM Selection Methods!";

// Log how many cards we found
console.log("Number of cards:", cards.length);

// Loop through all cards and change their text
cards.forEach(function(card, index) {
    card.textContent = `This is card number ${index + 1}`;
});

// Click event for change button
changeBtn.addEventListener("click", function() {
    title.textContent = "Button 1 was clicked!";
    description.textContent = "querySelectorAll found all cards at once!";
});

// Click event for color button
colorBtn.addEventListener("click", function() {
    cards.forEach(function(card) {
        card.style.backgroundColor = "#4CAF50";
        card.style.color = "white";
    });
});