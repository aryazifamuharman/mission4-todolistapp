const taskForm = document.getElementById("task-form");
const newTaskInput = document.getElementById("new-task");
const prioritySelect = document.getElementById("priority");
const dueDateInput = document.getElementById("due-date");
const todoList = document.getElementById("todo-list");
const doneList = document.getElementById("done-list");
const clearAllBtn = document.getElementById("clear-all");

// Tambah task baru
taskForm.addEventListener("submit", function (e) {
  e.preventDefault(); // cegah reload halaman

  const taskText = newTaskInput.value.trim();
  const priority = prioritySelect.value;
  const dueDate = dueDateInput.value;

  if (taskText === "") return;

  addTaskToTodo(taskText, priority, dueDate);

  // Reset input
  newTaskInput.value = "";
  dueDateInput.value = "";
  prioritySelect.value = "high";
});

// Fungsi membuat item task
function addTaskToTodo(text, priority, dueDate) {
  const li = document.createElement("li");
  li.classList.add("task-item", `priority-${priority}`);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const span = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = text;

  const dateLabel = document.createElement("small");
  dateLabel.classList.add("due-date");
  dateLabel.textContent = dueDate ? `📅 ${dueDate}` : "";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✕";
  deleteBtn.classList.add("delete-btn");

  // Centang checkbox → pindah ke Done
  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
      span.style.textDecoration = "line-through";
      span.style.color = "#aaa";
      setTimeout(() => {
        todoList.removeChild(li);
        addTaskToDone(text, dueDate);
      }, 400);
    }
  });

  // Tombol hapus per item
  deleteBtn.addEventListener("click", function () {
    todoList.removeChild(li);
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(dateLabel);
  li.appendChild(deleteBtn);
  todoList.appendChild(li);
}

// Fungsi tambah ke kolom Done
function addTaskToDone(text, dueDate) {
  const li = document.createElement("li");
  li.classList.add("task-item", "done-item");

  const span = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = "✔ " + text;
  span.style.textDecoration = "line-through";
  span.style.color = "#aaa";

  const dateLabel = document.createElement("small");
  dateLabel.classList.add("due-date");
  dateLabel.textContent = dueDate ? `📅 ${dueDate}` : "";

  li.appendChild(span);
  li.appendChild(dateLabel);
  doneList.appendChild(li);
}

// Hapus semua task di To Do
clearAllBtn.addEventListener("click", function () {
  todoList.innerHTML = "";
});
