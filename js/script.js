const mainTasksArea = document.querySelector('.main-tasks-area');  // Block to add tasks
const formInputTask = document.querySelector('.custom-form')  // forma to input new tasks
const btnAddNewTAsk = document.querySelector('.btn-are');


let arrOfTasks = [];


function createTask(newTaskText) {
   let taskBlock = document.createElement('div');
   taskBlock.classList.add('task-block')
   taskBlock.innerHTML = `
                  <div class="task-block__left">
                     <input type="checkbox" name="" id="1" class="chek">
                     <div class="task-text">${newTaskText}</div>
                  </div>
                  <div class="task-block__right">
                     <a href="#" class="pencil">
                        <img src="/source/icon/pencil.png" alt="" class="icon-pencil">
                     </a>
                     <a href="#" class="trash">
                        <img src="/source/icon/trash.png" alt="" class="icon-trash">
                     </a>
                  </div>`;

   let btnDeleteTask = taskBlock.querySelector('.trash');
   console.log(btnDeleteTask)

   mainTasksArea.append(taskBlock);

   btnDeleteTask.addEventListener('click', function (event) {
      event.preventDefault();
      mainTasksArea.removeChild(taskBlock);
      console.log('yes')
   })
}

btnAddNewTAsk.addEventListener('click', function () {
   if (formInputTask.value) {
      let valueOfInput = formInputTask.value;
      console.log(valueOfInput);

      createTask(formInputTask.value);
      formInputTask.value = '';
   }
})