// storage.js
const LOCAL_STORAGE_KEY = 'mi_agenda_web_data';

// Estructura inicial por defecto
const initialData = {
    contactos: [
        { id: 1, nombre: "Mario Reyes", telefono: "57262530", favorito: true },
        { id: 2, nombre: "Elena Gómez", telefono: "48901234", favorito: true },
        { id: 3, nombre: "Juan Marquez", telefono: "47464528", favorito: false },
        { id: 4, nombre: "Charlie Reyes", telefono: "52548729", favorito: false },
        { id: 5, nombre: "Alberto Valenzuela", telefono: "32347578", favorito: false }
    ],
    tareas: [],
    configuracion: { tema: 'claro' }
};

function saveAppData(data) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
}

function getAppData() {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    // Si no hay datos, devuelve el objeto inicial
    return data ? JSON.parse(data) : initialData;
}

export { getAppData, saveAppData };