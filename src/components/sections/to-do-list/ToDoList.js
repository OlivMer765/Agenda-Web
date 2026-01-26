import { ItemToDo } from "../../common/item-to-do-list/ItemTodoList.js"
import { getAppData, saveAppData } from "../../../utils/storage.js";

/**
 * @param {Function} refreshUI - Función de navegación viewToDoList
 * @param {Function} onEditRequest - Función de navegación que carga el form para editar
 */
let ToDoList = (refreshUI, onEditRequest) => {
    let sectionToDo = document.createElement("section");
    sectionToDo.className = "todo-list-section";
    
    let h2 = document.createElement("h2");
    h2.textContent = "Mis Tareas";
    sectionToDo.appendChild(h2);

    const agenda = getAppData();

    const handleDelete = (id) => {
        if (confirm("¿Eliminar tarea?")) {
            const data = getAppData();
            data.tareas = data.tareas.filter(t => t.id !== id);
            saveAppData(data);
            refreshUI();
        }
    };

    const handleEdit = (id) => {
        const data = getAppData();
        const tarea = data.tareas.find(t => t.id === id);
        // En lugar de prompt, llamamos a la función que abre el formulario
        onEditRequest(tarea);
    };

    const pesos = { "Alta": 3, "Media": 2, "Baja": 1 };
    const listaOrdenada = (agenda.tareas || []).sort((a, b) => pesos[b.prioridad] - pesos[a.prioridad]);

    listaOrdenada.forEach((tarea) => {
        sectionToDo.appendChild(ItemToDo(tarea, handleEdit, handleDelete));
    });

    return sectionToDo;
};

export { ToDoList };