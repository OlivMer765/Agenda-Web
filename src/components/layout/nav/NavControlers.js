import { NewContactForm } from "../../sections/formulario/Formulario";

let viewContacts = function () {
    container.innerHTML = "";
    container.appendChild(Contactos());
}

let addNewContact = function () {
    container.innerHTML = "";
    container.appendChild(NewContactForm());
}

export { viewContacts, addNewContact };