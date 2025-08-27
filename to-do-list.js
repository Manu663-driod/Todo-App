// Initial empty task array
let tasks = [];

// ✅ Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ✅ Load tasks from localStorage on page load
function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        // Convert createdAt back to Date objects
        tasks = tasks.map(task => ({
            ...task,
            createdAt: new Date(task.createdAt)
        }));
        displayTasks();
    }
}

// Add task event
document.getElementById("addTaskBtn").addEventListener("click", function() {
    const taskInput = document.getElementById("taskInput").value;
    if (taskInput) {
        // Create a new task object
        const newTask = {
            description: taskInput,
            completed: false,
            createdAt: new Date() // Store creation date
        };
        
        // Push new task into the tasks array
        tasks.push(newTask);

        // Clear the input field
        document.getElementById("taskInput").value = "";

        saveTasks();   // ✅ save after adding
        displayTasks();
    }
});

// Mark task as completed
function toggleTaskCompletion(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();   // ✅ save after toggle
    displayTasks();
}

// Delete task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();   // ✅ save after delete
    displayTasks();
}

// Filter completed tasks
document.getElementById("filterCompletedBtn").addEventListener("click", function() {
    const completedTasks = tasks.filter(task => task.completed);
    displayTasks(completedTasks);
});

// Display tasks function
function displayTasks(filteredTasks = tasks) {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = ""; // Clear existing tasks

    // Iterate over tasks and display them
    filteredTasks.forEach((task, index) => {
        const taskElement = document.createElement("div");
        taskElement.classList.add("task");

        // Task description
        const taskText = document.createElement("span");
        taskText.textContent = task.description + " (Created on: " + task.createdAt.toLocaleString() + ")";
        if (task.completed) {
            taskText.style.textDecoration = "line-through";
        }
        taskElement.appendChild(taskText);

        // Task buttons (Mark as completed / Delete)
        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";
        completeBtn.addEventListener("click", function() {
            toggleTaskCompletion(index);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", function() {
            deleteTask(index);
        });

        taskElement.appendChild(completeBtn);
        taskElement.appendChild(deleteBtn);

        taskList.appendChild(taskElement);
    });
}

// ✅ Load tasks on page load
window.onload = loadTasks;
