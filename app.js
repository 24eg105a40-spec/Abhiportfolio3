const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const filterButtons = document.querySelector(".filters");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
    list.innerHTML = "";

    const filtered = todos.filter(todo => {
        if (currentFilter === "active") return !todo.completed;
        if (currentFilter === "completed") return todo.completed;
        return true;
    });

    filtered.forEach(todo => {
        const li = document.createElement("li");

        if (todo.completed) li.classList.add("completed");

        li.dataset.id = todo.id;

        li.innerHTML = `
            <span>${todo.text}</span>
            <div class="actions">
                <button class="toggle">✓</button>
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </div>
        `;

        list.appendChild(li);
    });
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const text = input.value.trim();
    if (!text) return;

    todos.push({
        id: Date.now(),
        text,
        completed: false
    });

    saveTodos();
    renderTodos();
    input.value = "";
});

list.addEventListener("click", e => {
    const li = e.target.closest("li");
    if (!li) return;

    const id = Number(li.dataset.id);
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    if (e.target.classList.contains("delete")) {
        todos = todos.filter(t => t.id !== id);
    }

    if (e.target.classList.contains("toggle")) {
        todo.completed = !todo.completed;
    }

    if (e.target.classList.contains("edit")) {
        const newText = prompt("Edit task:", todo.text);

        if (newText !== null && newText.trim() !== "") {
            todo.text = newText.trim();
        }
    }

    saveTodos();
    renderTodos();
});

filterButtons.addEventListener("click", e => {
    if (!e.target.dataset.filter) return;

    currentFilter = e.target.dataset.filter;

    document.querySelectorAll(".filters button")
        .forEach(btn => btn.classList.remove("active"));

    e.target.classList.add("active");

    renderTodos();
});

renderTodos();
