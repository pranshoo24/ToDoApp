const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

// Add Task Button
function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const exists = tasks.some(task => task.text.toLowerCase() === text.toLowerCase());

    if (exists) {
        alert("Task already exists.");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    saveTasks();

    taskInput.value = "";
    taskInput.focus();

    renderTasks();

}

// Enter Key
taskInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        addTask();
    }

});

// Render Tasks
function renderTasks(){

    taskList.innerHTML = "";

    if(tasks.length === 0){

        taskList.innerHTML = `
            <p class="empty-message">
                🎉 No Tasks Yet <br>
                Add your first task.
            </p>
        `;

        updateStats();

        return;
    }

    tasks.forEach(task=>{

        const li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `

            <span>${task.completed ? "✔ " : ""}${task.text}</span>

            <div class="actions">

                <button class="complete-btn"
                onclick="toggleTask(${task.id})">

                ${task.completed ? "Undo" : "Complete"}

                </button>

                <button class="delete-btn"
                onclick="deleteTask(${task.id})">

                Delete

                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

    updateStats();

}

// Complete
function toggleTask(id){

    tasks = tasks.map(task=>{

        if(task.id === id){

            return{
                ...task,
                completed:!task.completed
            }

        }

        return task;

    });

    saveTasks();

    renderTasks();

}

// Delete
function deleteTask(id){

    const confirmDelete = confirm("Delete this task?");

    if(!confirmDelete){
        return;
    }

    tasks = tasks.filter(task=>task.id !== id);

    saveTasks();

    renderTasks();

}

// Save
function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}

// Stats
function updateStats(){

    let stats = document.querySelector(".stats");

    if(!stats){

        stats = document.createElement("div");

        stats.className = "stats";

        document.querySelector(".container").insertBefore(
            stats,
            taskList
        );

    }

    const completed = tasks.filter(task=>task.completed).length;

    stats.innerHTML = `

        <span>Total : ${tasks.length}</span>

        <span>Completed : ${completed}</span>

    `;

}

taskInput.focus();