let add = document.getElementById("add");
let input = document.getElementById("input");
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let doneTodos = JSON.parse(localStorage.getItem("doneTodos")) || [];
let noTodos = JSON.parse(localStorage.getItem("noTodos")) || [];

let one = document.getElementById("one");
let two = document.getElementById("two");

let doneSound = new Audio("updatepelgo-success-221935.mp3");
let noSound = new Audio("universfield-error-notification-153314.mp3");

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
  localStorage.setItem("doneTodos", JSON.stringify(doneTodos));
  localStorage.setItem("noTodos", JSON.stringify(noTodos));
}

function createTodo(todo, place = "tasks") {
  let tasks = document.querySelector(".tasks");

  let div = document.createElement("div");
  let divbt = document.createElement("div");

  let text = document.createTextNode(todo);

  let button = document.createElement("button");
  let button2 = document.createElement("button");
  let undo = document.createElement("button");

  let textbut = document.createTextNode("Done");
  let textbut2 = document.createTextNode("No");
  let textundo = document.createTextNode("Undo");

  div.appendChild(text);
  div.appendChild(divbt);

  divbt.appendChild(button);
  divbt.appendChild(button2);
  divbt.appendChild(undo);

  button.appendChild(textbut);
  button2.appendChild(textbut2);
  undo.appendChild(textundo);

  div.style.display = "flex";
  div.style.marginTop = "8px";
  div.style.borderRadius = "14px";
  div.style.padding = "10px";
  div.style.fontSize = "22px";
  div.style.backgroundColor = "#fffafd";
  div.style.color = "#5a414b";
  div.style.border = "1px solid #ead5dc";
  div.style.alignItems = "center";
  div.style.justifyContent = "space-between";
  div.style.position = "relative";
  div.style.boxShadow = "0 4px 12px rgba(130, 90, 105, 0.08)";

  button.style.backgroundColor = "#b97989";
  button.style.padding = "6px 10px";
  button.style.fontSize = "16px";
  button.style.color = "white";
  button.style.borderRadius = "9px";
  button.style.border = "none";
  button.style.cursor = "pointer";
  button.style.transition = "0.2s";

  button2.style.backgroundColor = "#c98f9e";
  button2.style.marginLeft = "7px";
  button2.style.padding = "6px 10px";
  button2.style.fontSize = "16px";
  button2.style.color = "white";
  button2.style.borderRadius = "9px";
  button2.style.border = "none";
  button2.style.cursor = "pointer";
  button2.style.transition = "0.2s";

  undo.style.backgroundColor = "#d8a7b1";
  undo.style.marginLeft = "7px";
  undo.style.padding = "6px 10px";
  undo.style.fontSize = "16px";
  undo.style.color = "#5a414b";
  undo.style.borderRadius = "9px";
  undo.style.border = "none";
  undo.style.cursor = "pointer";
  undo.style.transition = "0.2s";

  let deleteBtn = document.createElement("button");

  deleteBtn.innerHTML = "×";

  deleteBtn.style.color = "#b97989";
  deleteBtn.style.backgroundColor = "#f8e9ed";
  deleteBtn.style.border = "none";
  deleteBtn.style.fontSize = "16px";
  deleteBtn.style.fontWeight = "bold";
  deleteBtn.style.cursor = "pointer";
  deleteBtn.style.position = "absolute";
  deleteBtn.style.top = "-11px";
  deleteBtn.style.right = "-7px";
  deleteBtn.style.width = "22px";
  deleteBtn.style.height = "22px";
  deleteBtn.style.borderRadius = "50%";
  deleteBtn.style.display = "flex";
  deleteBtn.style.alignItems = "center";
  deleteBtn.style.justifyContent = "center";
  deleteBtn.style.lineHeight = "1";
  deleteBtn.style.transition = "0.2s";

  deleteBtn.onmouseenter = function () {
    deleteBtn.style.backgroundColor = "#b97989";
    deleteBtn.style.color = "white";
  };

  deleteBtn.onmouseleave = function () {
    deleteBtn.style.backgroundColor = "#f8e9ed";
    deleteBtn.style.color = "#b97989";
  };

  div.appendChild(deleteBtn);

  deleteBtn.onclick = function () {
    div.remove();

    let index = todos.indexOf(todo);

    if (index !== -1) {
      todos.splice(index, 1);
    }

    let doneIndex = doneTodos.indexOf(todo);

    if (doneIndex !== -1) {
      doneTodos.splice(doneIndex, 1);
    }

    let noIndex = noTodos.indexOf(todo);

    if (noIndex !== -1) {
      noTodos.splice(noIndex, 1);
    }

    saveTodos();
  };

  if (place === "tasks") {
    tasks.appendChild(div);
    undo.style.display = "none";
  }

  if (place === "done") {
    one.appendChild(div);
    button.style.display = "none";
    button2.style.display = "none";
    undo.style.display = "inline-block";
  }

  if (place === "no") {
    two.appendChild(div);
    button.style.display = "none";
    button2.style.display = "none";
    undo.style.display = "inline-block";
  }

  button.onclick = function () {
    doneSound.currentTime = 0;
    doneSound.play();

    let index = todos.indexOf(todo);

    if (index !== -1) {
      todos.splice(index, 1);
    }

    doneTodos.push(todo);

    saveTodos();

    one.appendChild(div);

    button.style.display = "none";
    button2.style.display = "none";
    undo.style.display = "inline-block";
  };

  button2.onclick = function () {
    noSound.currentTime = 0;
    noSound.play();

    let index = todos.indexOf(todo);

    if (index !== -1) {
      todos.splice(index, 1);
    }

    noTodos.push(todo);

    saveTodos();

    two.appendChild(div);

    button.style.display = "none";
    button2.style.display = "none";
    undo.style.display = "inline-block";
  };

  undo.onclick = function () {
    let doneIndex = doneTodos.indexOf(todo);
    let noIndex = noTodos.indexOf(todo);

    if (doneIndex !== -1) {
      doneTodos.splice(doneIndex, 1);
    }

    if (noIndex !== -1) {
      noTodos.splice(noIndex, 1);
    }

    todos.push(todo);

    saveTodos();

    tasks.appendChild(div);

    button.style.display = "inline-block";
    button2.style.display = "inline-block";
    undo.style.display = "none";
  };
}

add.onclick = function () {
  if (input.value.trim() === "") {
    return;
  }

  let todo = input.value.trim();

  todos.push(todo);

  saveTodos();

  createTodo(todo);

  input.value = "";
};

todos.forEach(function (todo) {
  createTodo(todo, "tasks");
});

doneTodos.forEach(function (todo) {
  createTodo(todo, "done");
});

noTodos.forEach(function (todo) {
  createTodo(todo, "no");
});