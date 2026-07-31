// ======================
// STORAGE - CAPA DE DATOS
// ======================

const STORAGE_KEY = "inv";

// Obtener datos
function getData() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error("Error leyendo datos:", error);
        return [];
    }
}

// Guardar datos
function saveData(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
        console.error("Error guardando datos:", error);
    }
}

// Limpiar datos
function clearData() {
    localStorage.removeItem(STORAGE_KEY);
}

// Reemplazar todo (para importación)
function replaceData(newData) {
    if (!Array.isArray(newData)) {
        console.error("Formato inválido");
        return;
    }
    saveData(newData);
}