document.addEventListener("DOMContentLoaded", () => {
  const todoForm = document.querySelector("#todoForm");
  const taskInput = document.querySelector("#taskInput");
  const inputError = document.querySelector("#inputError");
  const todoList = document.querySelector("#todoList");
  const taskCounter = document.querySelector("#taskCounter");
  const clearCompletedBtn = document.querySelector("#clearCompletedBtn");

  const getTasks = () => JSON.parse(localStorage.getItem("todo_tasks")) || [];
  const saveTasks = (tasks) => localStorage.setItem("todo_tasks", JSON.stringify(tasks));

  const updateCounter = (tasks) => {
    const total = tasks.length;
    const selesai = tasks.filter((task) => task.completed).length;
    const belumSelesai = total - selesai;
    taskCounter.textContent = `Total: ${total} Tugas | Selesai: ${selesai} | Belum Selesai: ${belumSelesai}`;
  };

  const renderTasks = () => {
    const tasks = getTasks();
    updateCounter(tasks);
    todoList.innerHTML = "";

    if (tasks.length === 0) {
      todoList.innerHTML = "<li class='empty-state'>Belum ada tugas tersimpan. Silakan tambahkan tugas baru di atas.</li>";
      return;
    }

    tasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.className = `todo-item ${task.completed ? "completed" : ""}`;
      li.innerHTML = `
        <span class="todo-text">${task.text}</span>
        <div class="todo-actions">
          <button type="button" class="action-btn complete-btn" data-index="${index}">
            ${task.completed ? "Batal" : "Selesai"}
          </button>
          <button type="button" class="action-btn delete-btn" data-index="${index}">Hapus</button>
        </div>
      `;
      todoList.appendChild(li);
    });
  };

  todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const taskText = taskInput.value.trim();

    if (taskText.length < 3) {
      taskInput.classList.add("error");
      inputError.style.display = "block";
      return;
    }

    taskInput.classList.remove("error");
    inputError.style.display = "none";

    const tasks = getTasks();
    tasks.push({ text: taskText, completed: false });
    saveTasks(tasks);
    taskInput.value = "";
    renderTasks();
  });

  todoList.addEventListener("click", (e) => {
    const index = e.target.dataset.index;
    if (index === undefined) return;

    const tasks = getTasks();
    if (e.target.classList.contains("complete-btn")) {
      tasks[index].completed = !tasks[index].completed;
      saveTasks(tasks);
      renderTasks();
    } else if (e.target.classList.contains("delete-btn")) {
      const yakin = confirm("Apakah Anda yakin ingin menghapus tugas ini?");
      if (yakin) {
        tasks.splice(index, 1);
        saveTasks(tasks);
        renderTasks();
      }
    }
  });

  clearCompletedBtn.addEventListener("click", () => {
    const tasks = getTasks();
    const remainingTasks = tasks.filter((task) => !task.completed);
    saveTasks(remainingTasks);
    renderTasks();
  });

  renderTasks();
});