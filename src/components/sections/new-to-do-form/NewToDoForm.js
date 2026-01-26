import { saveAppData, getAppData } from "../../../utils/storage.js";

/**
 * @param {Function} refreshUI - Función para volver a la lista
 * @param {Object} tareaAEditar - (Opcional) Tarea que se desea modificar
 */
function NewToDoForm(refreshUI, tareaAEditar = null) {
    let form = document.createElement("form");
    form.className = "new-todo-form";

    let title = document.createElement("h2");
    title.textContent = tareaAEditar ? "Editar Tarea" : "Nueva Tarea";
    form.appendChild(title);

    // --- Creación de inputs (Igual que antes pero con valores iniciales) ---
    
    // Tarea
    let labelTitulo = document.createElement("label");
    labelTitulo.textContent = "Tarea:";
    form.appendChild(labelTitulo);
    let inputTitulo = document.createElement("input");
    inputTitulo.type = "text";
    inputTitulo.required = true;
    inputTitulo.value = tareaAEditar ? tareaAEditar.titulo : ""; // Pre-rellenar
    form.appendChild(inputTitulo);

    // Descripción
    let labelDesc = document.createElement("label");
    labelDesc.textContent = "Descripción:";
    form.appendChild(labelDesc);
    let inputDesc = document.createElement("textarea");
    inputDesc.value = tareaAEditar ? tareaAEditar.descripcion : ""; // Pre-rellenar
    form.appendChild(inputDesc);

    // Prioridad
    let labelPrioridad = document.createElement("label");
    labelPrioridad.textContent = "Prioridad:";
    form.appendChild(labelPrioridad);
    let selectPrioridad = document.createElement("select");
    ["Alta", "Media", "Baja"].forEach(nivel => {
        let option = document.createElement("option");
        option.value = nivel;
        option.textContent = nivel;
        if (tareaAEditar && tareaAEditar.prioridad === nivel) option.selected = true;
        selectPrioridad.appendChild(option);
    });
    form.appendChild(selectPrioridad);

    // Fecha
    let labelFecha = document.createElement("label");
    labelFecha.textContent = "Fecha:";
    form.appendChild(labelFecha);
    let inputFecha = document.createElement("input");
    inputFecha.type = "date";
    inputFecha.required = true;
    inputFecha.value = tareaAEditar ? tareaAEditar.fecha : ""; // Pre-rellenar
    form.appendChild(inputFecha);

    // Botón
    let btnSubmit = document.createElement("button");
    btnSubmit.type = "submit";
    btnSubmit.textContent = tareaAEditar ? "Guardar Cambios" : "Guardar Tarea";
    form.appendChild(btnSubmit);

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const appData = getAppData();

        if (tareaAEditar) {
            // --- LÓGICA DE EDICIÓN ---
            const index = appData.tareas.findIndex(t => t.id === tareaAEditar.id);
            if (index !== -1) {
                appData.tareas[index] = {
                    ...tareaAEditar, // Mantiene el ID y el estado completado
                    titulo: inputTitulo.value,
                    descripcion: inputDesc.value,
                    prioridad: selectPrioridad.value,
                    fecha: inputFecha.value
                };
            }
        } else {
            // --- LÓGICA DE CREACIÓN ---
            appData.tareas.push({
                id: Date.now(),
                titulo: inputTitulo.value,
                descripcion: inputDesc.value,
                prioridad: selectPrioridad.value,
                fecha: inputFecha.value,
                completada: false
            });
        }

        saveAppData(appData);
        if (refreshUI) refreshUI(); // Regresa a la lista automáticamente
    });

    return form;
}

export { NewToDoForm };