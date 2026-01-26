/**
 * Componente de Perfil de Usuario con Modal Emergente
 */
export const UserProfile = () => {
    const container = document.createElement("div");
    container.className = "user-profile-wrapper";

    // 1. Elemento disparador (Texto + Icono)
    const trigger = document.createElement("div");
    trigger.className = "user-profile-trigger";

    const span = document.createElement("span");
    span.textContent = "Perfil";

    const img = document.createElement("img");
    img.src = "./assets/icons/account_circle.svg";
    img.alt = "User Icon";

    trigger.appendChild(span);
    trigger.appendChild(img);

    // 2. Cuadro Emergente (Modal/Card)
    const modal = document.createElement("div");
    modal.className = "user-modal hidden"; // Empieza oculto

    const title = document.createElement("h3");
    title.textContent = "Información de Sesión";

    const createInfoLine = (label, value) => {
        const p = document.createElement("p");
        const b = document.createElement("strong");
        b.textContent = `${label}: `;
        const text = document.createTextNode(value);
        p.appendChild(b);
        p.appendChild(text);
        return p;
    };

    const userLine = createInfoLine("Usuario", "Oliver_Merida_2026");
    const passLine = createInfoLine("Contraseña", "••••••••");

    const btnClose = document.createElement("button");
    btnClose.textContent = "Cerrar";
    btnClose.className = "btn-close-modal";
    btnClose.onclick = () => modal.classList.add("hidden");

    modal.appendChild(title);
    modal.appendChild(userLine);
    modal.appendChild(passLine);
    modal.appendChild(btnClose);

    // 3. Lógica para mostrar/ocultar
    trigger.onclick = () => {
        modal.classList.toggle("hidden");
    };

    // Cerrar si se hace click fuera del perfil
    document.addEventListener("click", (e) => {
        if (!container.contains(e.target)) {
            modal.classList.add("hidden");
        }
    });

    container.appendChild(trigger);
    container.appendChild(modal);

    return container;
};