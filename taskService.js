import { state } from "./state.js"
import { render } from "./render.js"
import { saveTasks } from "./storage.js";

function update(){
    saveTasks(state.tasks);
    render();
}

export function addTask(text, priority){

    if(text.trim() === ""){
        return;
    }

    state.tasks.push({
        id: Date.now(),
        text,
        done : false,
        createdAt : Date.now(),
        priority
    });
    update();

}

export function deleteTask(id) {
    const index = state.tasks.findIndex(
        task => task.id === id
    );
    state.tasks.splice(index, 1);
    update();
}

export function toggleTask(id) {
    const task = state.tasks.find(
        task => task.id === id
    )
    task.done = !task.done;
    update();
}

export function editTask(id, newText){

     const task = state.tasks.find(
        task => task.id === id
    )
    task.text = newText;
    update();
}

export function deleteCompletedTask(){

    state.tasks = state.tasks.filter(task => !task.done);
    update();

}
export function completeAllTask(){

    state.tasks.forEach(task => {
        task.done = true;
    });
    update();

}

export function uncompleteAllTask(){

    state.tasks.forEach(task => {
        task.done = false;
    });
    update();

}

