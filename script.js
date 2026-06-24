let addBtn = document.querySelector("#add-btn");
let taskInput = document.querySelector("#task-input");
let taskList = document.querySelector("#task-list");

addBtn.addEventListener("click", function() {
    // Get the value typed in the input
    let taskText = taskInput.value;

    // Don't add empty tasks
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    let li = document.createElement("li");
    li.className = "task-item";

    // Create a span for the task text
    let span = document.createElement("span");
    span.textContent = taskText;

    // Mark as complete when clicking the text
    span.addEventListener("click", function() {
        span.classList.toggle("completed");
    });

    // Create a delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    // Delete the task when clicking delete
    deleteBtn.addEventListener("click", function() {
        li.remove();
    });

    // Put the span and button inside the list item
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Put the list item inside the task list
    taskList.appendChild(li);

    // Clear the input field
    taskInput.value = "";
});

taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addBtn.click();
    }
});