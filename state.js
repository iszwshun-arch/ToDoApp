import { loadTasks } from "./storage.js";
export const state = {
    tasks : loadTasks(),
    filter: "all",
    sort: "new",
    searchText: ""
};