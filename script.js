const input = document.getElementById('task-input');
const btn = document.getElementById('add-btn');
const list = document.getElementById('task-list');
const counter = document.getElementById("counter");
let tasks = 0;

function count(){
    return list.children.length;
}

btn.addEventListener('click', () => {
if (input.value === "") return

const li = document.createElement('li');

li.innerHTML = `
    <span>${input.value}</span>
    <button class="delete-btn">Remove</button>
`;

list.appendChild(li);

tasks = count();

counter.textContent = `Total tasks: ${tasks}`;

input.value = "";

const delBtn = li.querySelector('.delete-btn');
delBtn.addEventListener('click', () => {
    li.remove();
    tasks = count();
    counter.textContent = `Total tasks: ${tasks}`;
    e.stopPropagation();
});
});

list.addEventListener("click", (event) => {
    if (event.target.tagName === "SPAN"){
        event.target.classList.toggle("done");
    }
});