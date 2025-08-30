let addBtn = document.getElementById("addBtn");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function() {
  let taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // create li
  let li = document.createElement("li");
  let taskSpan = document.createElement("span");
  taskSpan.textContent = taskText;
  li.appendChild(taskSpan);

  // delete button
  let delBtn = document.createElement("button");
  delBtn.textContent = "Del";
  delBtn.style.marginLeft = "5px";
  delBtn.style.background = "#b12d2dff";
  delBtn.style.color = "white";
  delBtn.style.border = "none";
  delBtn.style.padding = "5px 8px";
  delBtn.style.borderRadius = "5px";
  delBtn.style.cursor = "pointer";

  // delete click
  delBtn.addEventListener("click", function() {
    taskList.removeChild(li);
  });

  li.appendChild(delBtn);
  taskList.appendChild(li); 
  taskInput.value = ""; 
});
