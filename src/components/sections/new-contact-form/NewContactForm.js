import { saveAppData, getAppData } from "../../../utils/storage.js";

function NewContactForm(refreshUI) {

    let form = document.createElement("form");
    form.className = "new-contact-form";

    // Título
    let title = document.createElement("h2");
    title.textContent = "Nuevo Contacto";
    form.appendChild(title);

    // Campo Nombre
    let labelNombre = document.createElement("label");
    labelNombre.textContent = "Nombre:";
    labelNombre.htmlFor = "nombre";
    form.appendChild(labelNombre);

    let inputNombre = document.createElement("input");
    inputNombre.type = "text";
    inputNombre.id = "nombre";
    inputNombre.name = "nombre";
    inputNombre.required = true;
    inputNombre.placeholder = "Ingresa el nombre";
    form.appendChild(inputNombre);

    // Campo Teléfono
    let labelTelefono = document.createElement("label");
    labelTelefono.textContent = "Teléfono:";
    labelTelefono.htmlFor = "telefono";
    form.appendChild(labelTelefono);

    let inputTelefono = document.createElement("input");
    inputTelefono.type = "tel";
    inputTelefono.id = "telefono";
    inputTelefono.name = "telefono";
    inputTelefono.required = true;
    inputTelefono.placeholder = "Ej: 5551234567";
    form.appendChild(inputTelefono);

    // Contenedor de Botones (para alineación)
    let buttonContainer = document.createElement("div");
    buttonContainer.className = "form-buttons";

    // Botón Guardar (Submit)
    let btnSubmitContacto = document.createElement("button");
    btnSubmitContacto.type = "submit";
    btnSubmitContacto.textContent = "Guardar Contacto";
    buttonContainer.appendChild(btnSubmitContacto);

    form.appendChild(buttonContainer);

    // Manejo del Evento Submit
    form.onsubmit = function (e) {
        e.preventDefault();
        const formData = {
            nombre: inputNombre.value,
            telefono: inputTelefono.value
        };
        // Ejecutamos la función callback pasada por parámetro
        // miFuncion(formData);
    };

    // Programacion del formulario

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let nuevoContacto = {
            id: Date.now(),
            nombre: inputNombre.value,
            telefono: inputTelefono.value,
            favorito: false // Atributo por defecto
        };
        const agenda = getAppData();
        agenda.contactos.push(nuevoContacto);
        saveAppData(agenda);
        console.log("Contacto guardado:", nuevoContacto);
        form.reset();
        if (refreshUI) {
            refreshUI();
        }
        alert("¡Contacto guardado con éxito!");
    });

    return form;
}

export { NewContactForm };