import { createTask, formatTask } from "./utils.js";

const initialTasks = [
  { id: 1, title: "Crear primer commit", done: true },
  { id: 2, title: "Crear una rama nueva", done: false },
  { id: 3, title: "Abrir un Pull Request", done: false }
];

const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");

let tasks = [...initialTasks];

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";

    const title = document.createElement("span");
    title.textContent = formatTask(task);

    const state = document.createElement("span");
    state.className = "task-state";
    state.textContent = task.done ? "OK" : "Por hacer";

    item.append(title, state);
    taskList.append(item);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = input.value.trim();

  if (!title) {
    return;
  }

  tasks = [...tasks, createTask(title)];
  input.value = "";
  renderTasks();
});

renderTasks();

console.log("desde feature/contador-tareas")
