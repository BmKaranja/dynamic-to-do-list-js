document.addEventListener('DOMContentLoaded')
const addButton=document.getElementById('add-task-btn')
const taskInput=document.getElementById('task-input')
const taskList=document.getAnimations('task-list')
function addTask(){
    var taskText=taskInput.value.trim()
    if (taskText===""){
        alert("Please enter a task")
    }
    else{
    // 1. Create a new list item
    const li = document.createElement('li');
    li.textContent = taskText;

    // 2. Create a remove button
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.classList.add('remove-btn');

    // 3. Assign onclick event to remove the li
    removeBtn.onclick = function () {
      taskList.removeChild(li);
    };

    // 4. Append button to li, then li to taskList
    li.appendChild(removeBtn);
    taskList.appendChild(li);

    taskInput.value = '';
    }

    }
document.addEventListener('click', function(){
    addTask()
}
document.addEventListener('DOMContentLoaded', function () {
  const taskInput = document.getElementById('taskInput');

  // Add task when pressing Enter
  taskInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
      addTask();
    }
  });

  // Optionally call addTask immediately on load
  // (for example, to preload a default task or test)
  addButton.addEventListener('click', addTask);
})
)

function loadTasks() {
    const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    storedTasks.forEach(taskText => addTask(taskText, false)); // 'false' indicates not to save again to Local Storage
}

// Adjust `addTask` to optionally save tasks to avoid duplication when loading from Local Storage
function addTask(taskText, save = true) {
    // Task creation logic remains the same

    if (save) {
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        storedTasks.push(taskText);
        localStorage.setItem('tasks', JSON.stringify(storedTasks));
    }
}
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    // Other initialization code
});