import { ItemContacto } from "../../common/itemContacto/ItemContacto.js";
import { NewContactForm } from "../formulario/Formulario.js";
import { ContactList } from "./db.js";


let Contactos = () => {
    let sectionContactos = document.createElement("section");
    sectionContactos.className = "contactos";
    
    let h2 = document.createElement("h2");
    h2.textContent = "Contactos";
    sectionContactos.appendChild(h2);

    ContactList.forEach((contact) => {
        sectionContactos.appendChild(ItemContacto("account_circle.svg",
            contact.nombre, contact.telefono));        
    });
    
    sectionContactos.appendChild(ItemContacto("account_circle.svg", "Oliver Merida", "2021641"));
    // sectionContactos.appendChild(NewContactForm());

    return sectionContactos;
};

export { Contactos };