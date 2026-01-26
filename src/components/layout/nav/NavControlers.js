import { NewContactForm } from "../../sections/new-contact-form/NewContactForm.js";
import { Contactos } from "../../sections/contactos/Contactos.js";
import { NewToDoForm } from "../../sections/new-to-do-form/NewToDoForm.js";
import { ToDoList } from "../../sections/to-do-list/ToDoList.js";
import { DetalleContacto } from "../../sections/detalle-contactos/DetalleContacto.js";

/**
 * VISTA: AGENDA COMPLETA
 */
let viewContacts = function () {
    let container = document.getElementById("container");
    container.innerHTML = "";
    // Pasamos viewContacts como refreshUI y viewDetails para manejar los detalles
    container.appendChild(Contactos(viewContacts, viewDetails, false)); 
}

/**
 * VISTA: FORMULARIO NUEVO CONTACTO
 */
const addNewContact = () => {
    const container = document.getElementById("container");
    container.innerHTML = "";
    // Al guardar, nos redirige automáticamente a la agenda completa
    container.appendChild(NewContactForm(viewContacts));
};

/**
 * VISTA: FAVORITOS
 */
let viewFavorites = () => {
    let container = document.getElementById("container");
    container.innerHTML = "";
    // Pasamos viewFavorites como refreshUI y activamos el filtro (true)
    container.appendChild(Contactos(viewFavorites, viewDetails, true)); 
}

/**
 * VISTA: DETALLES DEL CONTACTO
 */
const viewDetails = (contacto) => {
    const container = document.getElementById("container");
    container.innerHTML = "";
    // Renderiza la ficha técnica y le pasa viewContacts para el botón "Volver"
    container.appendChild(DetalleContacto(contacto, viewContacts));
};

/**
 * VISTA: FORMULARIO NUEVA TAREA
*/
const addNewToDo = () => {
    const container = document.getElementById("container");
    container.innerHTML = "";
    container.appendChild(NewToDoForm(viewToDoList));
};

/**
 * Función que carga el formulario RELLENO para editar
 * @param {Object} tarea - Objeto de la tarea a editar
 */
const openEditToDoForm = (tarea) => {
    const container = document.getElementById("container");
    container.innerHTML = "";
    // Le pasamos la tarea al formulario para que se rellene solo
    container.appendChild(NewToDoForm(viewToDoList, tarea));
};

/**
 * VISTA: LISTA DE TAREAS
 */
const viewToDoList = () => {
    const container = document.getElementById("container");
    container.innerHTML = "";
    // Pasamos viewToDoList para refrescar y openEditToDoForm para manejar clics de editar
    container.appendChild(ToDoList(viewToDoList, openEditToDoForm));
};

export { 
    viewContacts, 
    addNewContact, 
    viewToDoList, 
    addNewToDo, 
    viewFavorites, 
    viewDetails,
    openEditToDoForm
};