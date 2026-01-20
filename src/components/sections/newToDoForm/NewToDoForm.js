import { ToDoData } from "../toDoList/db.js";

function NewToDoForm() {
    let form = document.createElement("form");
    form.className = "new-todo-form";

    // Título
    let title = document.createElement("h2");
    title.textContent = "Nueva Tarea";
    form.appendChild(title);

    // Campo Tarea (Título)
    let labelTitulo = document.createElement("label");
    labelTitulo.textContent = "Tarea:";
    labelTitulo.htmlFor = "titulo";
    form.appendChild(labelTitulo);

    let inputTitulo = document.createElement("input");
    inputTitulo.type = "text";
    inputTitulo.id = "titulo";
    inputTitulo.name = "titulo";
    inputTitulo.required = true;
    inputTitulo.placeholder = "Nombre de la tarea";
    form.appendChild(inputTitulo);

    // Campo Descripción
    let labelDesc = document.createElement("label");
    labelDesc.textContent = "Descripción:";
    labelDesc.htmlFor = "descripcion";
    form.appendChild(labelDesc);

    let inputDesc = document.createElement("textarea");
    inputDesc.id = "descripcion";
    inputDesc.name = "descripcion";
    inputDesc.placeholder = "Detalles de la tarea...";
    form.appendChild(inputDesc);

    // Campo Fecha
    let labelFecha = document.createElement("label");
    labelFecha.textContent = "Fecha de Vencimiento:";
    labelFecha.htmlFor = "fecha";
    form.appendChild(labelFecha);

    let inputFecha = document.createElement("input");
    inputFecha.type = "date";
    inputFecha.id = "fecha";
    inputFecha.name = "fecha";
    inputFecha.required = true;
    form.appendChild(inputFecha);

    // Contenedor de Botones
    let buttonContainer = document.createElement("div");
    buttonContainer.className = "form-buttons";

    // Botón Guardar
    let btnSubmitToDo = document.createElement("button");
    btnSubmitToDo.type = "submit";
    btnSubmitToDo.textContent = "Guardar Tarea";
    buttonContainer.appendChild(btnSubmitToDo);

    form.appendChild(buttonContainer);

    // Programación del formulario (Igual a NewContactForm)
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        let nuevaTarea = {
            titulo: inputTitulo.value,
            descripcion: inputDesc.value,
            fecha: inputFecha.value
        };

        console.log("Tarea guardada:", nuevaTarea);
        
        // Guardar directamente en la base de datos
        ToDoData.push(nuevaTarea);

        // Limpiar el formulario tras guardar
        form.reset();
        
        // Opcional: alert o feedback
        alert("¡Tarea guardada con éxito!");
    });

    return form;
}

export { NewToDoForm };