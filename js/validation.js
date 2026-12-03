/* Funciones reutilizables para limpiar texto, leer/guardar datos y mostrar estados de formularios. */
// Quita acentos y espacios externos para facilitar comparaciones de texto.
export function normalizeText(value=''){return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
// Recorta espacios y limita la longitud de un valor ingresado.
export function cleanText(value='',max=600){return String(value).trim().slice(0,max)}
// Lee una lista JSON de localStorage; devuelve una lista vacía si hay error o datos inválidos.
export function readLocalArray(key){try{const v=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(v)?v:[]}catch{return []}}
// Guarda una lista como JSON y devuelve false si el navegador bloquea el almacenamiento.
export function saveLocalArray(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
// Muestra un mensaje de estado con color de éxito o error.
export function setStatus(element,message,success=false){if(!element)return;element.textContent=message;element.style.color=success?'#2F5C1A':'#a33a2e'}
