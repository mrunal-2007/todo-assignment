let show = document.getElementById("show");
let task = document.getElementById("task");
let up = document.getElementById("up");
let ad = document.getElementById("ad");
up.style.display = "none";

let arr = [];
let editIndex = null;

function display() {
  show.innerHTML = null;
  for (let i = 0; i < arr.length; i++) {
    let div = document.createElement("div");
    div.style.display = "flex";
    let p1 = document.createElement("p");
    p1.innerText = arr[i];
    div.appendChild(p1);
    let editBtn = document.createElement("button");
    editBtn.innerText = "edit";
    editBtn.onclick = function () {
      editTodo(i);
    };
    div.appendChild(editBtn);
    let delBtn = document.createElement("button");
    delBtn.innerText = "delete";
    delBtn.onclick = function () {
      deleteTodo(i);
    };
    div.appendChild(delBtn);
    show.appendChild(div);
  }
}

function addTodo() {
  arr.push(task.value);
  task.value = null;
  display();
}

function deleteTodo(index) {
  arr.splice(index, 1);
  display();
}

function editTodo(index) {
  up.style.display = "inline";
  ad.style.display = "none";
  editIndex = index;
  task.value = arr[index];
}

function updateTodo() {
  arr[editIndex] = task.value;
  task.value = null;
  ad.style.display="inline"
  up.style.display="none"
  display();
}
