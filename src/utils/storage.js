// storage.js
const LOCAL_STORAGE_KEY = 'mi_agenda_web_data';

// Estructura inicial por defecto
const initialData = {
    contactos: [],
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