import { Button } from "./components/common/button/button.js";
import { Contactos } from "./components/sections/contactos/Contactos.js";
import { viewContacts } from "./components/layout/nav/NavControlers.js";
import { addNewContact } from "./components/layout/nav/NavControlers.js";

// App
let app = document.getElementById("app");

// section menu
let nav = document.getElementById("nav");

nav.appendChild(Button(
    "Agenda",
    "agenda",
    "account_circle.svg",
    viewContacts
));
nav.appendChild(Button(
    "Crear contacto",
    "plus",
    "add.svg",
    addNewContact
));
nav.appendChild(Button("ToDoList", "todoList", "checklist.svg"));
nav.appendChild(Button("Crear tarea", "plus", "add.svg"));

// section container
let container = document.getElementById("container");
container.innerHTML = "";
container.appendChild(Contactos());
// cargar al DOM
// app.appendChild(nav);
// app.appendChild(container);
