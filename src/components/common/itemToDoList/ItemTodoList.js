let ItemToDo = (titulo, descripcion, fecha) => {
    let div = document.createElement("div");
    div.className = "item-todo";

    // 1. Crear el Checkbox (Capa visual y funcional)
    let checkLabel = document.createElement("label");
    checkLabel.className = "checkbox-container";

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let checkmark = document.createElement("span");
    checkmark.className = "checkmark";

    checkLabel.appendChild(checkbox);
    checkLabel.appendChild(checkmark);

    // 2. Crear los elementos de texto (Lo que tenías antes)
    let infoContainer = document.createElement("div");
    infoContainer.className = "todo-info";

    let etiquetaTitulo = document.createElement("h3");
    etiquetaTitulo.textContent = titulo; // Ahora sí recibirá el valor

    let etiquetaDescripcion = document.createElement("p");
    etiquetaDescripcion.textContent = descripcion;

    let etiquetaFecha = document.createElement("span");
    etiquetaFecha.className = "todo-date";
    etiquetaFecha.textContent = `Vencimiento: ${fecha}`;

    // 3. Unir textos al contenedor de información
    infoContainer.appendChild(etiquetaTitulo);
    infoContainer.appendChild(etiquetaDescripcion);
    infoContainer.appendChild(etiquetaFecha);

    // 4. Lógica de tachado al marcar
    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            div.classList.add("completed");
        } else {
            div.classList.remove("completed");
        }
    });

    // 5. Ensamblaje final: Checkbox a la izquierda, Info a la derecha
    div.appendChild(checkLabel);
    div.appendChild(infoContainer);

    return div;
}

export { ItemToDo };