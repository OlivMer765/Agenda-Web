import { ItemContacto } from "../../common/item-contacto/ItemContacto.js";
import { getAppData } from "../../../utils/storage.js";

/**
 * @param {Function} refreshUI - Función para recargar la vista actual
 * @param {Function} onViewDetails - Función para abrir la vista de detalles
 * @param {Boolean} soloFavoritos - Si es true, filtra la lista
 */
let Contactos = (refreshUI, onViewDetails, soloFavoritos = false) => {
    let sectionContactos = document.createElement("section");
    sectionContactos.className = "contactos-section";
    
    let h2 = document.createElement("h2");
    h2.textContent = soloFavoritos ? "Mis Favoritos" : "Contactos";
    sectionContactos.appendChild(h2);

    const agenda = getAppData();
    // Nos aseguramos de que contactos sea un array, si no, usamos uno vacío
    let listaParaDibujar = agenda.contactos || [];

    // Lógica de filtrado para la vista de Favoritos
    if (soloFavoritos) {
        listaParaDibujar = listaParaDibujar.filter(c => c.favorito === true);
    }

    let grid = document.createElement("div");
    grid.className = "contactos-grid";

    // Validamos si hay elementos en la lista
    if (listaParaDibujar.length === 0) {
        let p = document.createElement("p");
        p.textContent = soloFavoritos 
            ? "No tienes contactos marcados como favoritos." 
            : "No hay contactos guardados en la agenda.";
        p.className = "empty-msg";
        p.style.textAlign = "center";
        p.style.marginTop = "20px";
        grid.appendChild(p);
    } else {
        // Mapeo de la lista real del LocalStorage
        listaParaDibujar.forEach((contact) => {
            grid.appendChild(
                ItemContacto(contact, refreshUI, onViewDetails)
            );        
        });
    }

    sectionContactos.appendChild(grid);

    return sectionContactos;
};

export { Contactos };