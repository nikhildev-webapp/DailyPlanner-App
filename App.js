// Load data wheen page loads
window.onload = function () {
    loadName();
    loadTask();
    updateClock();
    setInterval(updateClock, 1000);
}

// Part1:personal greeting
function saveName() {
    let name = document.getElementById('nameInput').value;
    if (name) {
        localStorage.setItem('username', name);
        showGreeting(name);
    }
}

function loadName() {
    let savedName = localStorage.getItem('username');
    if (savedName) {
        showGreeting(savedName);
    } else {
        document.getElementById('greeting').innerText='Welocme Please Ener your Name:'
    }
}

function showGreeting(name) {
    document.getElementById('greeting').innerText = `Hello:${name}`;
}

//Part2:Digital clock
function updateClock() {
  let now = new Date();
  let hours = now.getHours().toString().padStart(2, '0');
  let minutes = now.getMinutes().toString().padStart(2, '0');
  let seconds = now.getSeconds().toString().padStart(2, '0');
  let timeString = `${hours}:${minutes}:${seconds}`;
  document.getElementById('clock').innerText = timeString;
}


//Part3:task list:
let tasks = []; // keep tasks in memory

function loadTasks() {
  let savedTasks = localStorage.getItem('tasks');
  if (savedTasks) {
    tasks = JSON.parse(savedTasks);
  }
  renderTasks();
}

function addTask() {
  let taskText = document.getElementById('taskInput').value;
  if (taskText) {
    tasks.push(taskText);
    document.getElementById('taskInput').value = '';
    saveTasks();
    renderTasks();
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  let list = document.getElementById('taskList');
  list.innerHTML = '';

  tasks.forEach((task, index) => {
    let li = document.createElement('li');
    li.innerText = task;

    let btn = document.createElement('button');
    btn.innerText = 'Delete';
    btn.onclick = () => deleteTask(index);

    li.appendChild(btn);
    list.appendChild(li);
  });
}
