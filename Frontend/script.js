const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

const API_URL = "http://localhost:5000/api/tasks";

// Get tasks from backend
async function getTasks() {
    try {
        const response = await fetch(API_URL);
        const tasks = await response.json();

        taskList.innerHTML = "";

        if (tasks.length === 0) {
            taskList.innerHTML = "<div class='empty-message'>No tasks added yet.</div>";
            return;
        }

        tasks.forEach(function(task) {
            let statusClass = "";

            if (task.status === "Pending") {
                statusClass = "status-pending";
            } else if (task.status === "In Progress") {
                statusClass = "status-progress";
            } else if (task.status === "Completed") {
                statusClass = "status-completed";
            }

            const taskCard = document.createElement("div");
            taskCard.className = "task-card";

            taskCard.innerHTML = `
                <h3>${task.taskName}</h3>
                <p>Date: ${task.date}</p>
                <span class="status ${statusClass}">${task.status}</span>
                <br>
                <button class="delete-btn" onclick="deleteTask('${task._id}')">Delete</button>
            `;

            taskList.appendChild(taskCard);
        });
    } catch (error) {
        console.log("Error getting tasks:", error);
    }
}

// Add task to backend
taskForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const taskName = document.getElementById("taskName").value;
    const status = document.getElementById("status").value;
    const date = document.getElementById("date").value;

    const year = Number(date.split("-")[0]);
const currentYear = new Date().getFullYear();

if (date === "") {
    alert("Please select a date.");
    return;
}

if (year < currentYear || year > currentYear + 5) {
    alert("Please enter a valid year between " + currentYear + " and " + (currentYear + 5) + ".");
    return;
}

    const newTask = {
        taskName: taskName,
        status: status,
        date: date
    };

    try {
        await fetch(API_URL + "/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newTask)
        });

        taskForm.reset();
        getTasks();
    } catch (error) {
        console.log("Error adding task:", error);
    }
});

// Delete task from backend
async function deleteTask(id) {
    try {
        await fetch(API_URL + "/delete/" + id, {
            method: "DELETE"
        });

        getTasks();
    } catch (error) {
        console.log("Error deleting task:", error);
    }
}

getTasks();
