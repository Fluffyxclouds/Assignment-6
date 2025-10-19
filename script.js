// Task 0
console.log("Barys Dastan");
console.log("Group: IT-2406");
alert("Hello, world!");

//Task 1
let a = "Dastan";
let age = "19";
let isStudent = true;


let sum = 20 + 20;
let product = 5 * 5;
console.log("Sum:", sum)
console.log("Product:", product)
console.log("My name is " + a + " and I am " + age + " years old");

//Task 2
function changeText() {
    document.getElementById("text").textContent = "The text has been changed!";
}

//Task 3

function changeColor(){
    document.getElementById("Div").style.backgroundColor = "pink";
}
function changeSize() {
    document.getElementById("Div").style.fontSize = "25px";
}

//Task 4
function addItem() {
    let li = document.createElement("li");
    li.textContent = "New Item";
    document.getElementById("itemList").appendChild(li);
}

function removeItem() {
    let list = document.getElementById("itemList");
    if (list.lastChild) list.removeChild(list.lastChild);
}

//Task 5
document.addEventListener("DOMContentLoaded", () =>{let box = document.getElementById("colorBox");
box.addEventListener("mouseover", () => box.style.backgroundColor = "green");
box.addEventListener("mouseout", () => box.style.backgroundColor = "yellow");
});

//Task 6
let input = document.getElementById("TextInput");
let liveText = document.getElementById("liveText");
input.addEventListener("keyup", function() {
    liveText.textContent = input.value;
});

//Task 8
let tasks = [];
function addtask(){
    let input = document.getElementById("taskInput");
    let tasktext = input.value.trim();
    if (tasktext === "") return;


tasks.push(tasktext);
let li = document.createElement("li");
li.textContent = tasktext;

let del = document.createElement("button");
del.textContent = "Delete";
del.style.marginLeft = "20px";
del.addEventListener("click", () => {
    li.remove();
    tasks = tasks.filter(t => t !== taskText);
});

li.appendChild(del);
document.getElementById("todoList").appendChild(li);
input.value = "";
}