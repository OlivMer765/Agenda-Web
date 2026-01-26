import { Button } from "./components/common/button/Button.js";
import { UserProfile } from "./components/layout/user-profile/UserProfile.js";
import { viewContacts, addNewContact, viewToDoList, addNewToDo, viewFavorites } from "./components/layout/nav/NavControlers.js";

// 1. Referencias al DOM
let nav = document.getElementById("nav");
let container = document.getElementById("container");
let app = document.getElementById("app");
app.appendChild(UserProfile());

// 2. Construcción del Menú (Header/Nav)
nav.appendChild(Button("Agenda", "agenda", "account_circle.svg", viewContacts));
nav.appendChild(Button("Crear contacto", "plus", "add.svg", addNewContact));
nav.appendChild(Button("Favoritos", "favorites", "star.svg", viewFavorites));
nav.appendChild(Button("ToDoList", "todoList", "list.svg", viewToDoList));
nav.appendChild(Button("Crear tarea", "plus", "add.svg", addNewToDo));
viewContacts();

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