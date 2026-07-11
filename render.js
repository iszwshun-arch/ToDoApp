import { state } from "./state.js"

const list = document.getElementById("list");
const taskCount = document.getElementById("taskCount");
const priorityOrder = {
    high: 3,
    medium: 2,
    low: 1
};

export function render(){
    list.innerHTML = "";
    let filteredTasks = getFilteredTasks();
    const html = filteredTasks.map(createHTML).join("");
    list.innerHTML = html;
    taskCounter();
}

export function getFilteredTasks(){
    let filteredTasks = [...state.tasks];
    
    if(state.filter === "completed"){

        filteredTasks = filteredTasks.filter(task => task.done);

    }

     if(state.filter === "incompleted"){

        filteredTasks = filteredTasks.filter(task => !task.done);
    }

    filteredTasks = filteredTasks.filter(task => task.text.includes(state.searchText));

    if(state.sort === "new"){
    filteredTasks.sort((a, b) => b.createdAt - a.createdAt);
    }

    if(state.sort === "old"){
        filteredTasks.sort((a, b) => a.createdAt - b.createdAt);
    }

    if(state.sort === "priority"){
        filteredTasks.sort((a, b) => 
        priorityOrder[b.priority] - priorityOrder[a.priority]);
    }


    return filteredTasks;


}

export function createHTML(task){

    let priorityLabel = "";

    if(task.priority === "high"){
        task.priorityLabel = "高"
    }

    if(task.priority === "medium"){
        task.priorityLabel = "中"
    }

    if(task.priority === "low"){
        priorityLabel = "低"
    }
    
    return `<li
    data-id="${task.id}"
    class="${task.done ? "done" : "" }">
    [${task.priorityLabel}]${task.text}
     <button class="delete-btn">削除</button>
     <button class="edit-btn">編集</button>
    </li>`;

}

export function taskCounter(){

    const count = state.tasks.length;
    const completedCount = state.tasks.filter(task => task.done).length
    const incompletedCount = state.tasks.filter(task => !task.done).length

    taskCount.textContent = `総数${count} 完了${completedCount} 未完了${incompletedCount}`;
}