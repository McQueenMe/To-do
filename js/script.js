const mainTasksArea = document.querySelector('.main-tasks-area');  // Block to add tasks
const formInputTask = document.querySelector('.custom-form')  // forma to input new tasks
const btnAddNewTAsk = document.querySelector('.btn-are');
const statusEl = document.querySelector('.status-block__tasks-left');

let arrOfTasks = [];
let currentId = 0;
let statusLeft = 0;
let localStatus = 0;


function addToLS(obj) {
   arrOfTasks.push(obj);
   localStorage.setItem("Tasks", JSON.stringify(arrOfTasks));
}

function saveChanges() {
   localStorage.setItem("Tasks", JSON.stringify(arrOfTasks));
}

function updateStatus() {
   let currentTasksLeft = JSON.parse(localStorage.getItem('Tasks'));
   let currentValue = 0;
   currentTasksLeft.forEach(element => {
      if (element.chek === 'false') {
         currentValue++;
      }
   });
   if (currentValue === 1 || currentValue === 0) {
      statusEl.textContent = `${currentValue} task left`;
   } else {
      statusEl.textContent = `${currentValue} tasks left`;
   }

}

function loadTasksFromLS() {

   arrOfTasks = JSON.parse(localStorage.getItem("Tasks"))
   if (arrOfTasks) {
      arrOfTasks.forEach(element => {
         if (element.chek === 'false') {
            statusLeft++;
         }
         renderTasksFromLS(element);

      });
      localStatus = statusLeft;
      statusLeft = 0;
   }
}



function renderTasksFromLS(task) {
   let taskBlock = document.createElement('div');
   taskBlock.classList.add('task-block');
   taskBlock.id = currentId;
   currentId++;


   if (task.chek === 'true') {
      taskBlock.innerHTML = `
                  <div class="task-block__left">
                     <input type="checkbox" name="" id="1" class="chek" checked>
                     <div class="task-text">${task.text}</div>
                  </div>
                  <div class="task-block__right">
                  <button type="button" class="btn pencil btn-pencil" data-bs-toggle="modal"
                  data-bs-target="#exampleModal">
                  <img src="/source/icon/pencil.png" alt="" class="icon-pencil">
               </button>
                     <a href="#" class="trash">
                        <img src="/source/icon/trash.png" alt="" class="icon-trash">
                     </a>
                  </div>`;
   } else {
      taskBlock.innerHTML = `
      <div class="task-block__left">
         <input type="checkbox" name="" id="1" class="chek" >
         <div class="task-text">${task.text}</div>
      </div>
      <div class="task-block__right">
      <button type="button" class="btn pencil btn-pencil" data-bs-toggle="modal"
      data-bs-target="#exampleModal">
      <img src="/source/icon/pencil.png" alt="" class="icon-pencil">
   </button>
         <a href="#" class="trash">
            <img src="/source/icon/trash.png" alt="" class="icon-trash">
         </a>
      </div>`;
   }

   let textStyle = taskBlock.querySelector('.task-text');
   if (task.chek === 'true') {
      textStyle.style = 'text-decoration: line-through';
   };

   statusEl.textContent = `${statusLeft} tasks left`;


   let btnPencil = taskBlock.querySelector('.btn-pencil');
   let btnDeleteTask = taskBlock.querySelector('.trash');
   let chekElement = taskBlock.querySelector('.chek');


   btnPencil.addEventListener('click', function () {
      let title = document.querySelector('.modal-title');
      let text = document.querySelector('.modal-body');
      text.textContent = task.text;
      title.textContent = 'Ваше завдання';


   })

   chekElement.addEventListener('change', function () {
      let styleForText = taskBlock.querySelector('.task-text');
      if (chekElement.checked) {
         styleForText.style = 'text-decoration: line-through';
         arrOfTasks[taskBlock.id].chek = 'true';
         updateStatus()

      } else {
         styleForText.style = 'text-decoration: none';
         arrOfTasks[taskBlock.id].chek = 'false';
         updateStatus()
      }
      saveChanges();
      updateStatus()
   })

   btnDeleteTask.addEventListener('click', function (event) {
      let parent = event.target.parentNode.parentNode.parentNode;
      console.log(parent.id)
      event.preventDefault();
      mainTasksArea.removeChild(taskBlock);
      arrOfTasks.splice(parent.id, 1)
      console.log('yes');
      saveChanges();
      mainTasksArea.innerHTML = '';
      currentId = 0;
      loadTasksFromLS();
      updateStatus()
   })

   mainTasksArea.append(taskBlock);
}


function createTask(newTaskText) {
   let taskBlock = document.createElement('div');
   taskBlock.classList.add('task-block');
   taskBlock.id = currentId;
   currentId++;
   taskBlock.innerHTML = `
                  <div class="task-block__left">
                     <input type="checkbox" name="" id="1" class="chek">
                     <div class="task-text">${newTaskText}</div>
                  </div>
                  <div class="task-block__right">
                  <button type="button" class="btn pencil btn-pencil" data-bs-toggle="modal"
                  data-bs-target="#exampleModal">
                  <img src="/source/icon/pencil.png" alt="" class="icon-pencil">
               </button>
                     <a href="#" class="trash">
                        <img src="/source/icon/trash.png" alt="" class="icon-trash">
                     </a>
                  </div>`;


   let obj = {
      'text': newTaskText,
      'chek': 'false',
   };

   let btnDeleteTask = taskBlock.querySelector('.trash');
   console.log(btnDeleteTask);

   addToLS(obj)

   mainTasksArea.append(taskBlock);

   let chekElement = taskBlock.querySelector('.chek');

   chekElement.addEventListener('change', function () {
      let styleForText = taskBlock.querySelector('.task-text');
      if (chekElement.checked) {
         styleForText.style = 'text-decoration: line-through';
         arrOfTasks[taskBlock.id].chek = 'true';
         updateStatus()

      } else {
         styleForText.style = 'text-decoration: none';
         arrOfTasks[taskBlock.id].chek = 'false';
         updateStatus()
      }
      saveChanges();
      updateStatus()
   })

   btnDeleteTask.addEventListener('click', function (event) {
      event.preventDefault();
      mainTasksArea.removeChild(taskBlock);
      console.log('yes');
      updateStatus()
   })


   let btnPencil = taskBlock.querySelector('.btn-pencil');


   btnPencil.addEventListener('click', function () {
      let title = document.querySelector('.modal-title');
      let text = document.querySelector('.modal-body');
      text.textContent = newTaskText;
      title.textContent = 'Ваше завдання';


   })

}


btnAddNewTAsk.addEventListener('click', function () {
   if (formInputTask.value) {
      let valueOfInput = formInputTask.value;
      console.log(valueOfInput);

      createTask(formInputTask.value);
      formInputTask.value = '';
      console.log(statusLeft)
      localStatus++
      statusEl.textContent = `${localStatus} tasks left`;
      updateStatus()
   }
})



loadTasksFromLS()