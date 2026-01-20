import { NewContactForm } from "../../sections/newContactForm/NewContactForm.js";
import { Contactos } from "../../sections/contactos/Contactos.js";
import { NewToDoForm } from "../../sections/newToDoForm/NewToDoForm.js";
import { ToDoList } from "../../sections/toDoList/ToDoList.js";

let viewContacts = function () {
    let container = document.getElementById("container");
    container.innerHTML = "";
    container.appendChild(Contactos());
}

let addNewContact = function () {
    let container = document.getElementById("container");
    container.innerHTML = "";
    container.appendChild(NewContactForm());
}

let viewToDoList = () => {
    let container = document.getElementById("container");
    container.innerHTML = "";
    container.appendChild(ToDoList());
}

let addNewToDo = () => {
    let container = document.getElementById("container");
    container.innerHTML = "";
    container.appendChild(NewToDoForm());
}

export { viewContacts, addNewContact, viewToDoList, addNewToDo };