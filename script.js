
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");
    const progress = document.getElementById("progress");
    const counter = document.getElementById("counter");

    let currentEdit = null;

    function updateProgress() {
      const tasks = document.querySelectorAll("#taskList li");
      const completed = document.querySelectorAll("#taskList li.completed");
      const total = tasks.length;
      const done = completed.length;
      counter.textContent = `${done}/${total}`;
      progress.style.width = total === 0 ? "0%" : `${(done / total) * 100}%`;
    }

    function addTask() {
      const taskText = taskInput.value.trim();
      if (taskText === "") return;

      const li = document.createElement("li");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.onchange = () => {
        li.classList.toggle("completed", checkbox.checked);
        updateProgress();
      };

      const span = document.createElement("span");
      span.textContent = taskText;
      span.className = "task-text";

      const actions = document.createElement("div");
      actions.className = "actions";

      const editBtn = document.createElement("button");
      editBtn.innerHTML = "✏️";
      editBtn.onclick = () => openModal(span);

      const deleteBtn = document.createElement("button");
      deleteBtn.innerHTML = "🗑️";
      deleteBtn.onclick = () => {
        li.style.opacity = "0";
        li.style.transform = "translateX(50px)";
        setTimeout(() => {
          li.remove();
          updateProgress();
        }, 300);
      };

      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(actions);

      taskList.appendChild(li);

      taskInput.value = "";
      updateProgress();
    }

    /* -------- Modal Functions -------- */
    function openModal(span) {
      currentEdit = span;
      document.getElementById("editInput").value = span.textContent;
      document.getElementById("editModal").classList.add("active");
    }

    function closeModal() {
      document.getElementById("editModal").classList.remove("active");
      currentEdit = null;
    }

    function saveEdit() {
      const newValue = document.getElementById("editInput").value.trim();
      if (newValue && currentEdit) {
        currentEdit.textContent = newValue;
      }
      closeModal();
    }
  
  