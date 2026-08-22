const cl = console.log;

const form = document.getElementById("form");
const todoLi = document.getElementById("todoLi");
const todo = document.getElementById("todo");
const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");

let dataBase = [
  { id: "123", todo: "Datta" },
  { id: "124", todo: "Atul" },
];

// functions

// show on UI
function showUI(arr) {
  let result = "";

  arr.forEach((ele) => {
    result += `
            <li class="list-group-item d-flex justify-content-between align-items-center" id="${ele.id}">
                        <strong>${ele.todo}</strong>
                        <div>
                            <i onclick = "editTodo(this)" class="fa-regular fa-pen-to-square fa-2x text-primary"></i>
                            <i onclick = "removeTodo(this)" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                        </div>`;
  });
  todoLi.innerHTML = result;
}

showUI(dataBase);

// Creating Li

function createLi(obj) {
  let li = document.createElement("li");

  li.id = obj.id;

  li.className =
    "list-group-item d-flex justify-content-between align-items-center";

  li.innerHTML = `<strong>${obj.todo}</strong>
                        <div>
                            <i onclick = "editTodo(this)" class="fa-regular fa-pen-to-square fa-2x text-primary"></i>
                            <i onclick = "removeTodo(this)" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                        </div>`;

  todoLi.append(li);

  Swal.fire({
    title: "Todo Created Successfully!",
    text: "Your todo is created successfully.",
    icon: "success",
    timer: 1500,
  });
}

// Editing Todo

function editTodo(ele) {
  let editId = ele.closest("li").id;

  let editObj = dataBase.find((ele) => ele.id === editId);

  if (!editObj) return;

  todo.value = editObj.todo;

  submitBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
  updateBtn.setAttribute("data-edit-id", editId);
}

// Updating Todo

function onUpdateclick(event) {
  let updateId = event.target.dataset.editId;

  if (!todo.value.trim()) return;
  updateBtn.removeAttribute("data-edit-id");

  let updatedObj = { id: updateId, todo: todo.value.trim() };

  let updateIndex = dataBase.findIndex((ele) => ele.id === updateId);

  if (updateIndex === -1) return;

  dataBase[updateIndex] = updatedObj;

  document.getElementById(updateId).querySelector("strong").innerText =
   updatedObj.todo;

  updateBtn.classList.add("d-none");
  submitBtn.classList.remove("d-none");

  Swal.fire({
    title: "Todo Updated Successfully!",
    text: "Your todo is updated successfully.",
    icon: "success",
    timer: 1500,
  });
  form.reset();
}

// Removing Todo

function removeTodo(ele) {
  let removeId = ele.closest("li").id;

  let getConfirmed = confirm("Are you sure you Want to delete this Todo?");

  if (getConfirmed) {
    let removeObjIndex = dataBase.findIndex((ele) => ele.id === removeId);

    if (removeObjIndex === -1) return;

    dataBase.splice(removeObjIndex, 1);

    ele.closest("li").remove();

    Swal.fire({
      title: "Todo Deleted Successfully!",
      text: "Your todo is Deleted successfully.",
      icon: "success",
      timer: 1500,
    });
  }
}

function onTodoAdd(event) {
  event.preventDefault();

  if (!todo.value.trim()) return;

  let obj = { id: crypto.randomUUID(), todo: todo.value.trim() };

  dataBase.push(obj);

  createLi(obj);
  form.reset();
}

form.addEventListener("submit", onTodoAdd);
updateBtn.addEventListener("click", onUpdateclick);
