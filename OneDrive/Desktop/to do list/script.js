let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

/* 🕒 Date & Time */
function updateDateTime() {
  let now = new Date();
  document.getElementById("dateTime").innerText =
    now.toLocaleString();
}

setInterval(updateDateTime, 1000);
updateDateTime();

/* 🌙 Dark Mode */
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

/* ➕ Add Task */
function addTask() {
  let input = document.getElementById("taskInput");

  if (input.value === "") return;

  tasks.push({ text: input.value, completed: false });
  input.value = "";
  renderTasks();
}

/* ❌ Delete Task */
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

/* ✔ Toggle Task */
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

/* 🔍 Filter */
function filterTasks(type) {
  currentFilter = type;
  renderTasks();
}

/* 🔄 Render */
function renderTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {

    if (
      (currentFilter === "completed" && !task.completed) ||
      (currentFilter === "pending" && task.completed)
    ) return;

    let li = document.createElement("li");
    li.innerText = task.text;

    if (task.completed) {
      li.classList.add("completed");
    }

    li.onclick = () => toggleTask(index);

    let btn = document.createElement("button");
    btn.innerText = "X";
    btn.onclick = (e) => {
      e.stopPropagation();
      deleteTask(index);
    };

    li.appendChild(btn);
    list.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

renderTasks();