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
    removeBtn.className = 'remove-btn';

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
)

