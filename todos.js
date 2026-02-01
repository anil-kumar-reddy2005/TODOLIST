let todoItemsContainer=document.getElementById("todoItemsContainer");
let addTodoButton=document.getElementById("addTodoButton");
let saveTodoButton=document.getElementById("saveTodoButton");
function getTodoListFromLocalStorage(){
let stringifyObject=localStorage.getItem("todoList");
    let parseObject=JSON.parse(stringifyObject);
    if(parseObject===null){
        return [];
    }else{
        return parseObject;
    }
}
let todolist=getTodoListFromLocalStorage();

saveTodoButton.onclick=function(){
    localStorage.setItem("todoList",JSON.stringify(todolist));
    
}

function addTodo(){
    let todoLength=todolist.length;
    let userInputElement=document.getElementById("todoUserInput");
    let userInputValue=userInputElement.value;
    if(userInputValue===""){
        alert("Enter valid Input");
        return;
        
    }
    let newTodo={
        text:userInputValue,
        uniqueNo:todoLength+1,
        isChecked:false
    }
    todolist.push(newTodo);
    createAndAppendTodo(newTodo);
}
addTodoButton.onclick=function(){
    addTodo();
}



function createAndAppendTodo(todo){
let checkboxId="checkbox"+todo.uniqueNo;
let labelId="labelId"+todo.uniqueNo;    
let todoId="todo"+todo.uniqueNo;
let todoElement=document.createElement("li");
todoElement.classList.add("todo-item-container","d-flex","flex-row");
todoElement.id=todoId;
todoItemsContainer.appendChild(todoElement);
let inputElement=document.createElement("input");
inputElement.type="checkbox";
inputElement.id=checkboxId;
inputElement.checked=todo.isChecked;
inputElement.classList.add("checkbox-input");
todoElement.appendChild(inputElement);
inputElement.onclick=function(){
    onTodoStatusChange(checkboxId,labelId,todoId);
}
let labelContainer=document.createElement("div");
labelContainer.classList.add("d-flex" ,"flex-row", "label-container")
todoElement.appendChild(labelContainer);
let labelElement=document.createElement("label");
labelElement.setAttribute("for",checkboxId);
labelElement.id=labelId;
labelElement.classList.add("checkbox-label");
labelElement.textContent=todo.text;
if(todo.isChecked===true){
    labelElement.classList.add("checked");
}else{
    labelElement.classList.remove("checked");
}
labelContainer.appendChild(labelElement);
let deleteIconContainer=document.createElement("div");
deleteIconContainer.classList.add("delete-icon-container");
labelContainer.appendChild(deleteIconContainer);
let deleteIcon=document.createElement("i");
deleteIcon.classList.add("far","fa-trash-alt","delete-icon");
deleteIconContainer.appendChild(deleteIcon);
deleteIcon.onclick=function(){
    onDeleteTodo(todoId);
}
};

function onTodoStatusChange(checkboxId,labelId,todoId){
    let checkBoxElement=document.getElementById(checkboxId);
    let labelElement=document.getElementById(labelId);
    labelElement.classList.toggle("checked");

    let todoIndexObject=todolist.findIndex(function(eachTodo){
        let eachTodoId="todo"+eachTodo.uniqueNo;
        if(eachTodoId===todoId){
            return true;
        }else{
            return false;
        }
    });
    let todoObject=todolist[todoIndexObject];
    if(todoObject.isChecked===false){
        todoObject.isChecked=true;
    }
    else{
        todoObject.isChecked=false;
    }
}

function onDeleteTodo(todoId){
    let todoElement=document.getElementById(todoId);
    todoItemsContainer.removeChild(todoElement);
    let todoDeleteIndex=todolist.findIndex(function(eachTodo){
        let eachTodoId="todo"+eachTodo.uniqueNo;
        if(todoId===eachTodoId){
            return true;
        }else{
            return false;
        }
    });
   todolist.splice(todoDeleteIndex,1);
}

for(let todo of todolist){
    createAndAppendTodo(todo);
}

