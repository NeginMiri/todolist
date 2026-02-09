const taskInput = document.getElementById("task-input");
const addTask = document.getElementById("add-task");
const todoList = document.getElementById("todos-list");
const itemsLeft = document.getElementById("item-left");
const clear = document.getElementById("clean");
const tasks = [];
addTask.addEventListener("click", () => {
  const taskValue = taskInput.Value;
  if (taskInput.Value === "" || taskInput.Value === " ") {
    return;
  }
  tasks.push(taskValue);
  todoList.innerHTML = "";
  for (let i = 0; i < tasks.length; i++) {
    todoList.innerHTML += `
    <li style="padding:16px">${tasks[i]}</li>
    `
  }
  taskInput.Value = "";
  itemsLeft.innerText = `${tasks.length} items left`;
});
clear.addEventListener("click", () => {
  tasks.length = 0;
  todoList.innerHTML = "";
});
