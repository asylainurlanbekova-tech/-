const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

showTasks();

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Тапшырма жазыңыз!");
        return;
    }

    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);

    saveTasks();

    taskInput.value = "";

    showTasks();
});


function showTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const taskElement = document.createElement("div");

        taskElement.className = "task";

        if (task.completed) {
            taskElement.classList.add("completed");
        }

        taskElement.innerHTML = `
            <span class="task-text">${task.text}</span>

            <div class="task-buttons">

                <button
                    class="done-btn"
                    onclick="completeTask(${task.id})">
                    ${task.completed ? "Кайтаруу" : "Аткарылды"}
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${task.id})">
                    Өчүрүү
                </button>

            </div>
        `;

        taskList.appendChild(taskElement);
    });

    updateCount();
}


function completeTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();

    showTasks();
}


function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    saveTasks();

    showTasks();
}


function updateCount() {

    totalCount.textContent = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    });

    completedCount.textContent = completed.length;
}


function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));
}