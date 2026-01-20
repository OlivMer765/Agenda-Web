import { Button } from "./components/common/Button/Button.js";
import { Contactos } from "./components/sections/contactos/Contactos.js";
import { viewContacts, addNewContact, viewToDoList, addNewToDo } from "./components/layout/nav/NavControlers.js";
// App
let app = document.getElementById("app");

// section menu
let nav = document.getElementById("nav");

nav.appendChild(Button("Agenda", "agenda", "account_circle.svg", viewContacts));
nav.appendChild(Button("Crear contacto", "plus", "add.svg", addNewContact));
nav.appendChild(Button("ToDoList", "todoList", "list.svg", viewToDoList));
nav.appendChild(Button("Crear tarea", "plus", "add.svg", addNewToDo));

// section container
let container = document.getElementById("container");

container.innerHTML = "";
container.appendChild(Contactos());
// cargar al DOM
// app.appendChild(nav);
// app.appendChild(container);

// async function tareas() {
//     try {
//         let data = await fetch(["https://jsonplaceholder.typicode.com/posts"]);
//         let r = await data.json();
//         console.log(r);
//     } catch (error) {
        
//     }
    
// }

// tareas();

// console.log("Completado");