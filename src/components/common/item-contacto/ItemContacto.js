import { getAppData, saveAppData } from "../../../utils/storage.js";

let ItemContacto = (contacto, refreshUI, onViewDetails) => {
    let div = document.createElement("div");
    div.className = "item-contacto";

    // 1. Imagen de perfil
    let etiquetaImg = document.createElement("img");
    etiquetaImg.src = "./assets/icons/account_circle.svg";
    etiquetaImg.className = "img-perfil";

    // 2. Contenedor de texto
    let infoDiv = document.createElement("div");
    infoDiv.className = "info-basica";
    
    let h3 = document.createElement("h3");
    h3.textContent = contacto.nombre;
    
    let p = document.createElement("p");
    p.textContent = contacto.telefono;
    
    infoDiv.appendChild(h3);
    infoDiv.appendChild(p);

    // 3. Contenedor de acciones
    let acciones = document.createElement("div");
    acciones.className = "acciones-contacto";

    // --- Botón Favorito (Estrella) ---
    let btnFav = document.createElement("button");
    btnFav.className = contacto.favorito ? "btn-star active" : "btn-star";
    
    let imgStar = document.createElement("img");
    imgStar.src = "./assets/icons/star.svg";
    btnFav.appendChild(imgStar);

    btnFav.onclick = (e) => {
        e.stopPropagation();
        const data = getAppData();
        const target = data.contactos.find(item => item.id === contacto.id);
        if (target) {
            target.favorito = !target.favorito;
            saveAppData(data);
            
            // Verificación de seguridad antes de ejecutar
            if (typeof refreshUI === "function") {
                refreshUI();
            }
        }
    };

    // --- Botón Info (Detalles) ---
    let btnInfo = document.createElement("button");
    btnInfo.className = "btn-info-container";
    
    let imgInfo = document.createElement("img");
    imgInfo.src = "./assets/icons/info.svg";
    
    let spanTooltip = document.createElement("span");
    spanTooltip.className = "tooltip-details";
    spanTooltip.textContent = "Ver detalles";

    btnInfo.appendChild(imgInfo);
    btnInfo.appendChild(spanTooltip);
    
    btnInfo.onclick = (e) => {
        e.stopPropagation();
        if (typeof onViewDetails === "function") {
            onViewDetails(contacto);
        }
    };

    acciones.appendChild(btnFav);
    acciones.appendChild(btnInfo);

    // Ensamblaje final
    div.appendChild(etiquetaImg);
    div.appendChild(infoDiv);
    div.appendChild(acciones);

    return div;
}

export { ItemContacto };