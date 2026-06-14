let todoList = [
// {
//   item: 'buy milk',
//   dueDate: '4/10/2026'
// },
// {
//   item: 'go to college',
//   dueDate: '4/10/2026'
// }
];
function addTodo(){
  let inputElement = document.querySelector('#todo-input');
  let dateELement = document.querySelector('#todo-date');
  let todoItem = inputElement.value;
  let todoDate = dateELement.value;
  
  todoList.push({
    item: todoItem, 
    dueDate: todoDate
  });

  inputElement.value = '';
  dateELement.value = '';
  
  displayItems();
}
function displayItems(){
  let containerElement = document.querySelector('.todo-container');
  let newHtml = ``;
   for(let i = 0 ; i < todoList.length ; i++){

    // let todoItem = todoList[i].item;
    // let dueDate = todoList[i].dueDate;

   let{item, dueDate} = todoList[i];
   newHtml+= `
   <div class = "grid-container">
   <span>${item}</span>
   <span>${dueDate}</span>
   <button class="btn-delete" onclick = "todoList.splice(${i}, 1); displayItems();">Delete</button>
   </div>
   `;
  }
  containerElement.innerHTML = newHtml;
}

