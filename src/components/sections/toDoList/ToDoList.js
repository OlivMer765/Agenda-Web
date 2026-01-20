import { ItemToDo } from "../../common/itemToDoList/ItemTodoList.js"
import { ToDoData } from "./db.js";

let ToDoList = () => {
    let sectionToDo = document.createElement("section");
    sectionToDo.className = "todo-list-section";
    
    let h2 = document.createElement("h2");
    h2.textContent = "Mis Tareas";
    sectionToDo.appendChild(h2);

    // Recorrer la lista de tareas
    ToDoData.forEach((tarea) => {
        sectionToDo.appendChild(
            ItemToDo(tarea.titulo, tarea.descripcion, tarea.fecha)
        );
    });

    return sectionToDo;
};

export { ToDoList };