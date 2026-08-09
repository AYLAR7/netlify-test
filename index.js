"use strict";

const addInput = document.querySelector(".add-task-input");
const addBtn = document.querySelector(".add-task-btn");
const taskList = document.querySelector(".task-list");

addBtn.addEventListener("click", function () {
  const text = addInput.value;
  if (text !== "") {
    const div = document.createElement("div");
    div.classList.add("task");

    div.innerHTML = `
        <input type="checkbox" class="done" />
          <p class ="task-to-do">${text}</p>
          <div class="delete">❌</div>
  `;
    taskList.appendChild(div);
    addInput.value = "";
  }
});
addInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    const text = addInput.value;
    if (text !== "") {
      const div = document.createElement("div");
      div.classList.add("task");

      div.innerHTML = `
        <input type="checkbox" class="done" />
          <p class ="task-to-do">${text}</p>
          <div class="delete">❌</div>
  `;
      taskList.appendChild(div);
      addInput.value = "";
    }
  }
});

taskList.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete")) {
    event.target.parentElement.remove();
  }
  if (event.target.classList.contains("done")) {
    const task_item = event.target.parentElement;
    const text = task_item.querySelector("p");
    if (event.target.checked) {
      text.classList.add("completed");
    } else {
      text.classList.remove("completed");
    }
  }
});
