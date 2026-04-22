let tasks = [];

// Add Task
function addTask() {
    let taskInput = document.getElementById("task").value;
    let dateInput = document.getElementById("date").value;

    if (taskInput === "") return;

    let task = {
        text: taskInput,
        time: dateInput
    };

    tasks.push(task);
    displayTasks();

    document.getElementById("task").value = "";
}

// Display Tasks
function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${task.text} - ${task.time} 
        <button onclick="deleteTask(${index})">❌</button>`;
        list.appendChild(li);
    });
}

// Delete Task
function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}

// Reminder
function checkReminders() {
    let now = new Date();

    tasks.forEach((task) => {
        let taskTime = new Date(task.time);

        if (
            now.getFullYear() === taskTime.getFullYear() &&
            now.getMonth() === taskTime.getMonth() &&
            now.getDate() === taskTime.getDate() &&
            now.getHours() === taskTime.getHours() &&
            now.getMinutes() === taskTime.getMinutes()
        ) {
            alert("⏰ Reminder: " + task.text);
        }
    });
}

setInterval(checkReminders, 60000);