let taskInput = document.getElementById('taskInput');
let addTaskButton = document.getElementById('addTaskButton');
let taskList = document.getElementById('taskList');

addTaskButton.addEventListener('click', function() { 
    let newTask = taskInput.value;
    if (newTask) {
        let listItem = document.createElement('li');
        listItem.textContent = newTask;
        taskList.appendChild(listItem);
        taskInput.value = '';
    }
});
