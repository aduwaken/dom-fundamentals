let title = document.getElementById("main-title");
let description = document.getElementById("description");
let button = document.getElementById("change-btn");

// Reading content
console.log(title.textContent);

// Changing content
title.textContent = "DOM Manipulation Works!";
description.textContent = "JavaScript just changed this text!";

// Changing styles
title.style.color = "blue";

// Adding a click event
button.addEventListener("click", function() {
    title.textContent = "You clicked the button!";
    title.style.color = "red";
    description.textContent = "Events are working perfectly!";
});