let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
renderTasks();
}

function addTask(){

const text = document.getElementById("taskInput").value;
const date = document.getElementById("taskDate").value;
const priority = document.getElementById("priority").value;

if(text==="") return;

tasks.push({
text,
date,
priority,
completed:false
});

document.getElementById("taskInput").value="";
saveTasks();
}

function toggleTask(index){
tasks[index].completed=!tasks[index].completed;
saveTasks();
}

function deleteTask(index){
tasks.splice(index,1);
saveTasks();
}

function editTask(index){

let updated = prompt(
"Edit Task",
tasks[index].text
);

if(updated){
tasks[index].text=updated;
saveTasks();
}
}

function renderTasks(){

const list = document.getElementById("taskList");
list.innerHTML="";

let completed = 0;

tasks.forEach((task,index)=>{

if(task.completed) completed++;

let li = document.createElement("li");

li.className =
`${task.priority.toLowerCase()}
${task.completed ? "completed" : ""}`;

li.innerHTML = `
<div>
<h3>${task.text}</h3>
<p>${task.date || "No Deadline"}</p>
<p>Priority: ${task.priority}</p>
</div>

<div class="actions">
<button onclick="toggleTask(${index})">
${task.completed ? "Undo":"Done"}
</button>

<button onclick="editTask(${index})">
Edit
</button>

<button onclick="deleteTask(${index})">
Delete
</button>
</div>
`;

list.appendChild(li);
});

updateProgress(completed);
}

function updateProgress(completed){

let percent =
tasks.length===0
?0
:(completed/tasks.length)*100;

document.getElementById("progress")
.style.width = percent + "%";

document.getElementById("progressText")
.innerText =
Math.round(percent) + "% Completed";
}

document.getElementById("search")
.addEventListener("keyup",function(){

let value =
this.value.toLowerCase();

document.querySelectorAll("#taskList li")
.forEach(task=>{

task.style.display =
task.innerText.toLowerCase()
.includes(value)
? "flex"
: "none";
});
});

renderTasks();