const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const filterButtons = document.querySelectorAll(".filter-btn");
const taskCount =document.getElementById("task-count");
const prioritySelect = document.getElementById("priority-select");
const searchInput = document.getElementById("search-input");
let searchQuery = "";
let currentFilter = "all";

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    list.innerHTML = "";

    const visibleTasks = tasks.filter((task) => {
        const matchesFilter =
            currentFilter === "all" ||
        (currentFilter === "active" && !task.completed)||
        (currentFilter === "completed" && task.completed);
        const matchesSearch = task.text.toLowerCase().includes(searchQuery);
        return matchesFilter && matchesSearch;
    });

    visibleTasks.forEach((task) => {
        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => toggleTask(task.id));

        const span = document.createElement("span");
        span.textContent = task.text;

        const badge = document.createElement("span");
        badge.textContent = task.priority || "medium";
        badge.className = `badge badge-${task.priority || "medium"}`;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", () => deleteTask(task.id));

        li.append(checkbox, span, badge, deleteBtn);
        list.appendChild(li);
    });

    const remaining = tasks.filter((task) => !task.completed).length;
    taskCount.textContent = `${remaining} task${remaining === 1 ? "" : "s"} left`;
}

function addTask(text, priority) {
    tasks.push({ id: Date.now(), text: text, completed: false, priority: priority });
    saveTasks();
    renderTasks();
}

function toggleTask(id) {
    tasks = tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = input.value.trim();
    if (text === "") return;

    addTask(text, prioritySelect.value);
    input.value = "";
    input.focus();
});

filterButtons.forEach((btn) =>{
    btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        filterButtons.forEach((b)=> b.classList.remove("active"));
        btn.classList.add("active");
        renderTasks();
    });
});

searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim().toLowerCase();
    renderTasks();
});
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggle.textContent = theme === "dark" ? "Light" : "Dark";
    localStorage.setItem("theme", theme);
}

applyTheme(localStorage.getItem("theme") || "light");

themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
});
renderTasks();