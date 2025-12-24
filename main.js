const loadBtn = document.getElementById("loadTasksBtn");
const taskList = document.getElementById("taskList");
const statusMessage = document.getElementById("statusMessage");

const taskManager = new TaskManager();

loadBtn.addEventListener("click", async () => {
  statusMessage.textContent = "Loading...";

  try {
    const rawTasks = await fetchTasks();

    const jsonString = JSON.stringify(rawTasks);
    const parsedTasks = JSON.parse(jsonString);

    const taskObjects = parsedTasks.map(
      t => new Task(t.id, t.title, t.completed)
    );

    taskManager.setTasks(taskObjects);
    renderTasks();
    statusMessage.textContent = "";

  } catch (error) {
    statusMessage.textContent = "Failed to load tasks.";
  }
});

function renderTasks() {
  taskList.innerHTML = "";

  taskManager.tasks.forEach(task => {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task";

    if (task.completed) {
      taskDiv.classList.add("completed");
    }

    const titleSpan = document.createElement("span");
    titleSpan.textContent = task.title;

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle";
    toggleBtn.addEventListener("click", () => {
      taskManager.toggleTask(task.id);
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      taskManager.removeTask(task.id);
      renderTasks();
    });

    taskDiv.appendChild(titleSpan);
    taskDiv.appendChild(toggleBtn);
    taskDiv.appendChild(deleteBtn);

    taskList.appendChild(taskDiv);
  });
}
