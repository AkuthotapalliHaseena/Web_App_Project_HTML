function addTask(){

let taskInput = document.getElementById("taskInput").value
let taskDate = document.getElementById("taskDate").value
let taskTime = document.getElementById("taskTime").value

if(taskInput === ""){
alert("Please enter a task")
return
}

let li = document.createElement("li")

li.innerHTML = taskInput + " | Date: " + taskDate + " | Time: " + taskTime + " "

let completeBtn = document.createElement("button")
completeBtn.innerText = "Complete"

completeBtn.onclick = function(){
li.classList.add("complete")
document.getElementById("completedTasks").appendChild(li)
completeBtn.remove()
}

let editBtn = document.createElement("button")
editBtn.innerText = "Edit"

editBtn.onclick = function(){
let newTask = prompt("Edit task:", taskInput)
if(newTask){
li.firstChild.textContent = newTask + " | Date: " + taskDate + " | Time: " + taskTime + " "
}
}

let deleteBtn = document.createElement("button")
deleteBtn.innerText = "Delete"

deleteBtn.onclick = function(){
li.remove()
}

li.appendChild(completeBtn)
li.appendChild(editBtn)
li.appendChild(deleteBtn)

document.getElementById("pendingTasks").appendChild(li)

document.getElementById("taskInput").value=""
document.getElementById("taskDate").value=""
document.getElementById("taskTime").value=""
}