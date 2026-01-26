/**
 * Crea un ítem de la lista de tareas
 */
let ItemToDo = (tarea, onEdit, onDelete) => {
    // 1. Contenedor Principal
    const div = document.createElement("div");
    div.className = `item-todo priority-${tarea.prioridad.toLowerCase()}`;
    if (tarea.completada) div.classList.add("completed");

    // 2. Sección Checkbox
    const checkLabel = document.createElement("label");
    checkLabel.className = "checkbox-container";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarea.completada;

    const checkmark = document.createElement("span");
    checkmark.className = "checkmark";

    checkLabel.appendChild(checkbox);
    checkLabel.appendChild(checkmark);

    // 3. Sección Información
    const infoContainer = document.createElement("div");
    infoContainer.className = "todo-info";

    const badgePrioridad = document.createElement("span");
    badgePrioridad.className = "priority-badge";
    badgePrioridad.textContent = tarea.prioridad;

    const etiquetaTitulo = document.createElement("h3");
    etiquetaTitulo.textContent = tarea.titulo;

    const etiquetaDescripcion = document.createElement("p");
    etiquetaDescripcion.textContent = tarea.descripcion;

    const etiquetaFecha = document.createElement("span");
    etiquetaFecha.className = "todo-date";
    etiquetaFecha.textContent = `Vencimiento: ${tarea.fecha}`;

    infoContainer.appendChild(badgePrioridad);
    infoContainer.appendChild(etiquetaTitulo);
    infoContainer.appendChild(etiquetaDescripcion);
    infoContainer.appendChild(etiquetaFecha);

    // 4. Sección Acciones (Botones con imágenes SVG)
    const actionsContainer = document.createElement("div");
    actionsContainer.className = "todo-actions";

    // Botón Editar
    const btnEdit = document.createElement("button");
    btnEdit.className = "btn-edit";
    btnEdit.title = "Editar";
    
    const imgEdit = document.createElement("img");
    imgEdit.src = "./assets/icons/edit.svg"; // Ruta a tu SVG
    
    btnEdit.appendChild(imgEdit);
    btnEdit.onclick = () => onEdit(tarea.id);

    // Botón Eliminar
    const btnDelete = document.createElement("button");
    btnDelete.className = "btn-delete";
    btnDelete.title = "Eliminar";

    const imgDelete = document.createElement("img");
    imgDelete.src = "./assets/icons/trash.svg"; // Ruta a tu SVG (o delete.svg)

    btnDelete.appendChild(imgDelete);
    btnDelete.onclick = () => onDelete(tarea.id);

    actionsContainer.appendChild(btnEdit);
    actionsContainer.appendChild(btnDelete);

    // 5. Lógica del Checkbox
    checkbox.onchange = () => {
        tarea.completada = checkbox.checked;
        div.classList.toggle("completed", checkbox.checked);
    };

    // 6. Ensamblaje
    div.appendChild(checkLabel);
    div.appendChild(infoContainer);
    div.appendChild(actionsContainer);

    return div;
};

export { ItemToDo };