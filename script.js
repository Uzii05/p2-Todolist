let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";
let searchText = "";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filters button");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    let filtered = tasks.filter(task => {

    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "pending") return !task.completed;

    if (currentFilter === "personal" ||
        currentFilter === "work" ||
        currentFilter === "other") {
        return task.category === currentFilter;
    }

    return true;
});


    if (searchText) {
        filtered = filtered.filter(task =>
            task.text.toLowerCase().includes(searchText.toLowerCase())
        );
    }

    if (filtered.length === 0) {
        document.getElementById("emptyState").style.display = "block";
    } else {
        document.getElementById("emptyState").style.display = "none";
    }

   filtered.forEach(task => {

    const li = document.createElement("li");

    const left = document.createElement("div");
    left.className = "task-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "checkbox";
    checkbox.checked = task.completed;

    checkbox.onclick = () => toggleTask(task.id);

    const content = document.createElement("div");

    const text = document.createElement("div");
    text.className = "task-text";
    text.textContent = task.text;

    if (task.completed) {
        text.style.textDecoration = "line-through";
        text.style.color = "gray";
    }

    const meta = document.createElement("div");
    meta.className = "task-meta";
    meta.textContent =
        task.priority + " • " +
        task.category + " • " +
        (task.dueDate || "No date");

    content.appendChild(text);
    content.appendChild(meta);

    left.appendChild(checkbox);
    left.appendChild(content);

    const right = document.createElement("div");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => editTask(task.id);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteTask(task.id);

    right.appendChild(editBtn);
    right.appendChild(deleteBtn);

    li.appendChild(left);
    li.appendChild(right);

    taskList.appendChild(li);
});


    updateStats();
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("taskCounter").textContent = pending;
}

function addTask() {
    if (taskInput.value.trim() === "") return;

    tasks.push({
        id: Date.now(),
        text: taskInput.value,
        completed: false,
        priority: document.getElementById("prioritySelect").value,
        category: document.getElementById("categorySelect").value,
        dueDate: document.getElementById("dueDateInput").value
    });

    taskInput.value = "";
    saveTasks();
    renderTasks();
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function editTask(id) {
    const newText = prompt("Edit task:");
    if (!newText) return;

    tasks = tasks.map(task =>
        task.id === id ? { ...task, text: newText } : task
    );
    saveTasks();
    renderTasks();
}

function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
}

function deleteAll() {
    tasks = [];
    saveTasks();
    renderTasks();
}

addBtn.onclick = addTask;

searchInput.oninput = (e) => {
    searchText = e.target.value;
    renderTasks();
};

filterButtons.forEach(btn => {
    btn.onclick = () => {
        currentFilter = btn.dataset.filter;
        renderTasks();
    };
});

document.getElementById("clearCompleted").onclick = clearCompleted;
document.getElementById("deleteAll").onclick = deleteAll;

renderTasks();
