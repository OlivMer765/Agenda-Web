let DetalleContacto = (contacto, onBack) => {
    let section = document.createElement("section");
    section.className = "detalle-contacto-view";

    let card = document.createElement("div");
    card.className = "detalle-card";

    // Botón Volver
    let btnBack = document.createElement("button");
    btnBack.className = "btn-back";
    let imgBack = document.createElement("img");
    imgBack.src = "./assets/icons/arrow_back.svg"; // Asegúrate de tener este icono
    let textBack = document.createTextNode(" Volver a la lista");
    btnBack.appendChild(imgBack);
    btnBack.appendChild(textBack);
    btnBack.onclick = onBack;

    // Título y Foto
    let imgGrande = document.createElement("img");
    imgGrande.src = "./assets/icons/account_circle.svg";
    imgGrande.className = "img-detalle-grande";

    let h2 = document.createElement("h2");
    h2.textContent = "Información del Contacto";

    // Campos de información
    let crearCampo = (label, valor) => {
        let p = document.createElement("p");
        p.className = "detalle-item";
        let strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        let span = document.createElement("span");
        span.textContent = valor;
        p.appendChild(strong);
        p.appendChild(span);
        return p;
    };

    let campoNombre = crearCampo("Nombre", contacto.nombre);
    let campoTelefono = crearCampo("Teléfono", contacto.telefono);
    let campoId = crearCampo("ID de Registro", contacto.id);

    // Unir todo
    card.appendChild(btnBack);
    card.appendChild(imgGrande);
    card.appendChild(h2);
    card.appendChild(campoNombre);
    card.appendChild(campoTelefono);
    card.appendChild(campoId);
    
    section.appendChild(card);

    return section;
}

export { DetalleContacto };