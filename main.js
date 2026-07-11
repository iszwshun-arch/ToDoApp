import { saveTasks, loadTasks } from "./storage.js";
import { state } from "./state.js"
import { render } from "./render.js"
import { addTask, deleteTask, toggleTask, editTask, deleteCompletedTask, 
    completeAllTask, uncompleteAllTask } from "./taskService.js"

const searchInput = document.getElementById("searchInput");
const input = document.getElementById("input");         
const add = document.getElementById("add");
const all = document.getElementById("all");
const completed = document.getElementById("completed");
const incompleted = document.getElementById("incompleted");
const list = document.getElementById("list");
const taskCount = document.getElementById("taskCount");
const newest = document.getElementById("newest");
const oldest = document.getElementById("oldest");
const deleteCompleted = document.getElementById("deleteCompleted");
const completeAll = document.getElementById("completeAll");
const uncompleteAll = document.getElementById("uncompleteAll");
const priority = document.getElementById("priority");
const prioritySort = document.getElementById("prioritySort");

function update(){

    saveTasks(state.tasks);
    render();

}

render();
add.addEventListener("click", ()=> {
    addTask(input.value, priority.value);
    input.value = "";
});


all.addEventListener("click", () => {
    state.filter = "all";
    render();
});

completed.addEventListener("click", () => {
    state.filter = "completed";
     render();
});

incompleted.addEventListener("click", () => {
    state.filter = "incompleted";
     render();
});

input.addEventListener("keydown", (event) => {
    if(event.key === "Enter"){
        addTask(input.value);
    }

})

searchInput.addEventListener("input", () => {
    state.searchText = searchInput.value;
    render();
});

newest.addEventListener("click", () => {
    state.sort = "new";
    render();
});

oldest.addEventListener("click", () => {
    state.sort = "old";
    render();
});

prioritySort.addEventListener("click", () => {
    state.sort = "priority";
    render();
});


deleteCompleted.addEventListener("click", () => {

    if(!confirm("完了済みを全て削除しますか？")){
        return
    }
    deleteCompletedTask();

});

completeAll.addEventListener("click", () => {

   completeAllTask();

});

uncompleteAll.addEventListener("click", () => {
    uncompleteAllTask();
});

list.addEventListener("click", (event) => {
    const li = event.target.closest("li");
    if(!li)return;
    const id = Number(li.dataset.id);

    if(event.target.classList.contains("delete-btn")){

        if(!confirm("削除しますか？")){
        return
        }

        deleteTask(index);

        return
    }

     if(event.target.classList.contains("edit-btn")){

        const newText = prompt("新しいタスク", state.tasks[index].text);
        if(newText === null) return;

        editTask(index, newText)
        return
     }

    toggleTask(index)

});