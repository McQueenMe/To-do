const placeForTasks = document.querySelector('.tasks');
const addBtn = document.querySelector('.add-btn');
const inputAdd = document.querySelector('.input');

let currentId = 0;
let arrOfTask = [];


// ==================== Загрузка ====================
function loadTasks() {

   const savedTasks = localStorage.getItem('to-do-tasks');

   if (!savedTasks) {
      updateTasks();
      return;
   }

   arrOfTask = JSON.parse(savedTasks);

   arrOfTask.forEach(task => {
      createTask(task.task, task.chek, false);
   });

}


// ==================== Сохранение ====================
function updateTasks() {

   localStorage.setItem('to-do-tasks', JSON.stringify(arrOfTask));

}


// ==================== Создание задачи ====================
function createTask(value, chek = false, save = true) {

   const li = document.createElement('div');
   const checkbox = document.createElement('input');
   const taskText = document.createElement('p');
   const btnDelete = document.createElement('button');
   const leftDiv = document.createElement('div');


   leftDiv.classList.add('left');

   btnDelete.textContent = 'Delete';
   btnDelete.classList.add('btn', 'btn-danger');

   taskText.textContent = value;
   taskText.classList.add('task');


   li.classList.add('li-el');

   currentId++;
   li.id = currentId;

   checkbox.type = 'checkbox';
   checkbox.classList.add('chek');

   checkbox.checked = chek;

   if (chek) {
      taskText.style = 'text-decoration: line-through';
   }

   leftDiv.append(checkbox);
   leftDiv.append(taskText);

   li.append(leftDiv);
   li.append(btnDelete);

   placeForTasks.append(li);

   if (save) {

      arrOfTask.push({
         task: value,
         chek: checkbox.checked
      });

      updateTasks();
   }


   // ==================== Изменение состояния checkbox ====================

   checkbox.addEventListener('change', () => {

      const task = arrOfTask.find(el => el.task === value);

      if (task) {
         if (task.chek === false) {
            taskText.style = 'text-decoration: line-through';
         } else {
            taskText.style = ''
         }
         task.chek = checkbox.checked;

         updateTasks();
      }

   });


   // ==================== Удаление ====================

   btnDelete.addEventListener('click', () => {

      li.remove();

      arrOfTask = arrOfTask.filter(el => el.task !== value);

      updateTasks();

   });

}


// ==================== Добавление новой задачи ====================

addBtn.addEventListener('click', () => {

   const value = inputAdd.value.trim();

   if (!value) return;

   createTask(value);

   inputAdd.value = '';

});


// ==================== Запуск ====================

loadTasks();